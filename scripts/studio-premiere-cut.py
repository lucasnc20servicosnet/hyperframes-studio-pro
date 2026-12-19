#!/usr/bin/env python3
"""
HyperFrames Studio Pro — Premiere Pro Smart Ingest, Auto-Cut, Word-Sync & Subject Cutout Engine.

Capabilities (100% local, zero paid APIs):
  1. Ingests raw camera footage (.mp4/.mov) or audio, optional trim (--start / --duration),
     optional RMS silence valley auto-cut (--auto-cut) with alternating punch-in zoom metadata.
  2. Normalizes video to 30fps CFR Rec.709 H.264 (assets/video/aroll.mp4) and masters voiceover
     with broadcast EQ + compression + true-peak limiting (assets/audio/voiceover.wav).
  3. Runs offline word-level ASR (faster-whisper int8 with millisecond word timestamps)
     and dynamic-programming 11-character single-line rhythmic caption grouping (0-frame gap).
  4. Optionally runs `hyperframes remove-background` (u2net_human_seg ONNX) to generate
     VP9+Alpha `assets/video/aroll-cutout.webm` for Text/Graphics Behind Subject compositing.
"""

from __future__ import annotations

import argparse
import json
import math
import os
import re
import subprocess
from pathlib import Path
from typing import Any

import numpy as np
import soundfile as sf


def run_cmd(cmd: list[str], cwd: Path | None = None) -> str:
    proc = subprocess.run(
        cmd,
        cwd=str(cwd) if cwd else None,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"Command failed ({proc.returncode}): {' '.join(cmd)}\n{proc.stderr[-1200:]}")
    return proc.stdout


def probe_media(path: Path) -> dict[str, Any]:
    out = run_cmd(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration:stream=index,codec_type,codec_name,width,height,r_frame_rate",
            "-of",
            "json",
            str(path),
        ]
    )
    return json.loads(out)


def detect_speech_segments(
    wav_path: Path,
    min_pause: float = 0.36,
    lead_in: float = 0.12,
    lead_out: float = 0.16,
    rms_percentile: float = 22.0,
) -> list[dict[str, float]]:
    data, sr = sf.read(str(wav_path), dtype="float32")
    mono = data.mean(axis=1) if data.ndim > 1 else data
    total_dur = len(mono) / sr

    win = int(0.02 * sr)
    hop = int(0.01 * sr)
    if len(mono) < win:
        return [{"start": 0.0, "end": round(total_dur, 3)}]

    n_frames = 1 + (len(mono) - win) // hop
    rms = np.array(
        [float(np.sqrt(np.mean(mono[i * hop : i * hop + win] ** 2) + 1e-12)) for i in range(n_frames)],
        dtype=np.float32,
    )
    noise_floor = float(np.percentile(rms, rms_percentile))
    peak = float(np.percentile(rms, 95.0))
    thresh = max(0.008, noise_floor + 0.14 * max(0.0, peak - noise_floor))

    active = rms >= thresh
    raw_spans: list[tuple[float, float]] = []
    in_seg = False
    seg_start = 0.0
    for idx, val in enumerate(active):
        t = idx * 0.01
        if val and not in_seg:
            in_seg = True
            seg_start = t
        elif not val and in_seg:
            in_seg = False
            raw_spans.append((seg_start, t))
    if in_seg:
        raw_spans.append((seg_start, total_dur))

    if not raw_spans:
        return [{"start": 0.0, "end": round(total_dur, 3)}]

    merged: list[list[float]] = []
    for s, e in raw_spans:
        s_pad = max(0.0, s - lead_in)
        e_pad = min(total_dur, e + lead_out)
        if e - s < 0.08:
            continue
        if merged and (s_pad - merged[-1][1]) < min_pause:
            merged[-1][1] = max(merged[-1][1], e_pad)
        else:
            merged.append([s_pad, e_pad])

    # Snap to 30fps frame boundaries
    snapped: list[dict[str, float]] = []
    cursor = 0.0
    for idx, (s, e) in enumerate(merged):
        sf_start = math.floor(s * 30.0) / 30.0
        sf_end = math.ceil(e * 30.0) / 30.0
        if sf_end - sf_start < 0.25:
            continue
        dur = round(sf_end - sf_start, 6)
        snapped.append(
            {
                "index": idx,
                "sourceStart": round(sf_start, 6),
                "sourceEnd": round(sf_end, 6),
                "timelineStart": round(cursor, 6),
                "timelineEnd": round(cursor + dur, 6),
                "duration": dur,
                "recommendedZoom": 1.13 if idx % 2 == 1 else 1.0,
            }
        )
        cursor += dur
    return snapped


def balance_words_11char(words: list[dict[str, Any]], max_chars: int = 11) -> list[dict[str, Any]]:
    """
    Premiere Pro viral dynamic caption standard:
      - Single line, max 11 characters per block (long individual words stay isolated)
      - 0-frame gap on continuous speech (< 0.32s pause between adjacent words)
    """
    if not words:
        return []

    blocks: list[dict[str, Any]] = []
    i = 0
    n = len(words)
    while i < n:
        w0 = words[i]["word"].strip()
        start = float(words[i]["start"])
        end = float(words[i]["end"])
        chosen = [words[i]]
        text = w0
        j = i + 1
        while j < n:
            nxt = words[j]["word"].strip()
            gap = float(words[j]["start"]) - end
            candidate = f"{text} {nxt}".strip()
            if gap <= 0.28 and len(candidate) <= max_chars and not re.search(r"[.!?]$", text):
                text = candidate
                end = float(words[j]["end"])
                chosen.append(words[j])
                j += 1
            else:
                break
        blocks.append(
            {
                "text": text,
                "start": round(start, 4),
                "end": round(max(start + 0.14, end), 4),
                "wordCount": len(chosen),
            }
        )
        i = j

    # Zero-frame gap smoothing across continuous speech
    for k in range(len(blocks) - 1):
        gap = blocks[k + 1]["start"] - blocks[k]["end"]
        if 0.0 <= gap <= 0.26:
            blocks[k]["end"] = blocks[k + 1]["start"]

    return blocks


def transcribe_words(wav_path: Path, language: str = "pt", model_size: str = "small") -> list[dict[str, Any]]:
    from faster_whisper import WhisperModel

    proc = subprocess.run(
        [
            "ffmpeg",
            "-v",
            "error",
            "-i",
            str(wav_path),
            "-f",
            "f32le",
            "-acodec",
            "pcm_f32le",
            "-ac",
            "1",
            "-ar",
            "16000",
            "-",
        ],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"FFmpeg 16kHz decode failed: {proc.stderr.decode('utf-8', 'replace')}")
    audio_16k = np.frombuffer(proc.stdout, dtype=np.float32)

    model = WhisperModel(model_size, device="cpu", compute_type="int8", cpu_threads=max(2, os.cpu_count() or 2))
    segments, _ = model.transcribe(
        audio_16k,
        language=language,
        word_timestamps=True,
        vad_filter=True,
        vad_parameters={"min_silence_duration_ms": 240},
    )

    words: list[dict[str, Any]] = []
    for seg in segments:
        for w in seg.words or []:
            token = w.word.strip()
            if not token:
                continue
            words.append(
                {
                    "word": token,
                    "start": round(float(w.start), 4),
                    "end": round(float(w.end), 4),
                    "probability": round(float(w.probability), 3),
                }
            )
    return words


def find_accent_words(words: list[dict[str, Any]], wav_path: Path) -> list[dict[str, Any]]:
    data, sr = sf.read(str(wav_path), dtype="float32")
    mono = data.mean(axis=1) if data.ndim > 1 else data

    accents: list[dict[str, Any]] = []
    last_t = -999.0
    for w in words:
        clean = re.sub(r"[^\wÀ-ÿ%$0-9]", "", w["word"])
        if len(clean) < 4 and not any(ch.isdigit() for ch in clean):
            continue
        s0 = max(0, int(w["start"] * sr))
        s1 = min(len(mono), max(s0 + 1, int(w["end"] * sr)))
        energy = float(np.sqrt(np.mean(mono[s0:s1] ** 2) + 1e-12))
        is_numeric = any(ch.isdigit() for ch in clean)
        score = energy * (1.45 if is_numeric else 1.0) * (1.2 if len(clean) >= 7 else 1.0)
        if score >= 0.085 and (w["start"] - last_t) >= 1.15:
            accents.append(
                {
                    "word": clean.upper(),
                    "time": w["start"],
                    "end": w["end"],
                    "score": round(score, 4),
                }
            )
            last_t = w["start"]
    return accents


def main() -> None:
    ap = argparse.ArgumentParser(description="Premiere Pro Smart Auto-Cut, Word-Sync & Subject Cutout for HyperFrames")
    ap.add_argument("--input", required=True, help="Input video (.mp4/.mov) or audio (.wav/.mp3)")
    ap.add_argument("--out-dir", required=True, help="Target HyperFrames project root directory")
    ap.add_argument("--start", type=float, default=0.0, help="Trim start in seconds")
    ap.add_argument("--duration", type=float, default=0.0, help="Optional trim duration in seconds")
    ap.add_argument("--language", default="pt", help="Speech language code (default: pt)")
    ap.add_argument("--whisper-model", default="small", help="faster-whisper model size (tiny|base|small|medium)")
    ap.add_argument("--auto-cut", action="store_true", help="Remove silence pauses and concatenate clean speech takes")
    ap.add_argument("--min-pause", type=float, default=0.38, help="Minimum silence pause in seconds for --auto-cut")
    ap.add_argument("--cutout", action="store_true", help="Generate VP9+Alpha subject cutout WebM via u2net_human_seg")
    ap.add_argument("--cutout-duration", type=float, default=0.0, help="Optional limit (s) for cutout layer")
    args = ap.parse_args()

    src = Path(args.input).resolve()
    out_dir = Path(args.out_dir).resolve()
    video_dir = out_dir / "assets" / "video"
    audio_dir = out_dir / "assets" / "audio"
    video_dir.mkdir(parents=True, exist_ok=True)
    audio_dir.mkdir(parents=True, exist_ok=True)

    info = probe_media(src)
    has_video = any(s.get("codec_type") == "video" for s in info.get("streams", []))

    trim_args: list[str] = []
    if args.start > 0:
        trim_args += ["-ss", f"{args.start:.4f}"]
    if args.duration > 0:
        trim_args += ["-t", f"{args.duration:.4f}"]

    voice_af = (
        "highpass=f=80,"
        "equalizer=f=210:t=q:w=1.2:g=-2.2,"
        "equalizer=f=3300:t=q:w=1.1:g=2.4,"
        "acompressor=threshold=-19dB:ratio=2.8:attack=10:release=130:makeup=2.0,"
        "alimiter=limit=0.84"
    )

    raw_trimmed_wav = audio_dir / "_trimmed_raw.wav"
    run_cmd(
        [
            "ffmpeg",
            "-y",
            *trim_args,
            "-i",
            str(src),
            "-vn",
            "-af",
            voice_af,
            "-ar",
            "48000",
            "-ac",
            "2",
            "-c:a",
            "pcm_s16le",
            str(raw_trimmed_wav),
        ]
    )

    aroll_out = video_dir / "aroll.mp4"
    voice_out = audio_dir / "voiceover.wav"
    cut_segments: list[dict[str, float]] = []

    if has_video:
        trimmed_mp4 = video_dir / "_trimmed_source.mp4"
        # Commercial Rec.709 30fps CFR clean transcode (vertical 1080x1920 or native 1920x1080)
        v_stream = next(s for s in info["streams"] if s.get("codec_type") == "video")
        vw, vh = int(v_stream["width"]), int(v_stream["height"])
        target_w, target_h = (1080, 1920) if vh >= vw else (1920, 1080)
        vf_chain = (
            f"scale={target_w}:{target_h}:force_original_aspect_ratio=increase:flags=lanczos,"
            f"crop={target_w}:{target_h},"
            "fps=30,format=yuv420p"
        )
        run_cmd(
            [
                "ffmpeg",
                "-y",
                *trim_args,
                "-i",
                str(src),
                "-vf",
                vf_chain,
                "-af",
                voice_af,
                "-c:v",
                "libx264",
                "-preset",
                "fast",
                "-crf",
                "17",
                "-g",
                "30",
                "-c:a",
                "aac",
                "-b:a",
                "192k",
                "-ar",
                "48000",
                str(trimmed_mp4),
            ]
        )

        if args.auto_cut:
            cut_segments = detect_speech_segments(raw_trimmed_wav, min_pause=args.min_pause)
            if len(cut_segments) > 1:
                fc_parts: list[str] = []
                concat_ins: list[str] = []
                for idx, seg in enumerate(cut_segments):
                    s0, s1 = seg["sourceStart"], seg["sourceEnd"]
                    fc_parts.append(f"[0:v]trim=start={s0}:end={s1},setpts=PTS-STARTPTS[v{idx}];")
                    fc_parts.append(f"[0:a]atrim=start={s0}:end={s1},asetpts=PTS-STARTPTS[a{idx}];")
                    concat_ins.append(f"[v{idx}][a{idx}]")
                fc = "".join(fc_parts) + "".join(concat_ins) + f"concat=n={len(cut_segments)}:v=1:a=1[outv][outa]"
                run_cmd(
                    [
                        "ffmpeg",
                        "-y",
                        "-i",
                        str(trimmed_mp4),
                        "-filter_complex",
                        fc,
                        "-map",
                        "[outv]",
                        "-map",
                        "[outa]",
                        "-c:v",
                        "libx264",
                        "-preset",
                        "fast",
                        "-crf",
                        "17",
                        "-g",
                        "30",
                        "-pix_fmt",
                        "yuv420p",
                        "-c:a",
                        "aac",
                        "-b:a",
                        "192k",
                        str(aroll_out),
                    ]
                )
            else:
                trimmed_mp4.replace(aroll_out)
        else:
            trimmed_mp4.replace(aroll_out)
            dur_val = float(probe_media(aroll_out)["format"]["duration"])
            cut_segments = [
                {
                    "index": 0,
                    "sourceStart": 0.0,
                    "sourceEnd": round(dur_val, 4),
                    "timelineStart": 0.0,
                    "timelineEnd": round(dur_val, 4),
                    "duration": round(dur_val, 4),
                    "recommendedZoom": 1.0,
                }
            ]

        if trimmed_mp4.exists():
            trimmed_mp4.unlink()

        run_cmd(
            [
                "ffmpeg",
                "-y",
                "-i",
                str(aroll_out),
                "-vn",
                "-ar",
                "48000",
                "-ac",
                "2",
                "-c:a",
                "pcm_s16le",
                str(voice_out),
            ]
        )
    else:
        raw_trimmed_wav.replace(voice_out)

    if raw_trimmed_wav.exists():
        raw_trimmed_wav.unlink()

    # Offline Word-Level Transcription + 11-char Premiere Caption Blocks + Accent Detection
    words = transcribe_words(voice_out, language=args.language, model_size=args.whisper_model)
    captions_11 = balance_words_11char(words, max_chars=11)
    accents = find_accent_words(words, voice_out)

    cutout_path: str | None = None
    if has_video and args.cutout:
        cutout_src = aroll_out
        temp_cut_src: Path | None = None
        if args.cutout_duration > 0:
            temp_cut_src = video_dir / "_cutout_window.mp4"
            run_cmd(
                [
                    "ffmpeg",
                    "-y",
                    "-t",
                    f"{args.cutout_duration:.4f}",
                    "-i",
                    str(aroll_out),
                    "-c:v",
                    "libx264",
                    "-crf",
                    "16",
                    "-an",
                    str(temp_cut_src),
                ]
            )
            cutout_src = temp_cut_src

        cutout_webm = video_dir / "aroll-cutout.webm"
        run_cmd(
            [
                "hyperframes",
                "remove-background",
                str(cutout_src),
                "-o",
                str(cutout_webm),
                "--device",
                "cpu",
                "--quality",
                "balanced",
            ]
        )
        if temp_cut_src and temp_cut_src.exists():
            temp_cut_src.unlink()
        cutout_path = str(cutout_webm.relative_to(out_dir))

    final_dur = float(probe_media(voice_out)["format"]["duration"])
    payload = {
        "duration": round(final_dur, 4),
        "fps": 30,
        "frames": round(final_dur * 30),
        "video": str(aroll_out.relative_to(out_dir)) if has_video else None,
        "cutout": cutout_path,
        "voiceover": str(voice_out.relative_to(out_dir)),
        "cuts": cut_segments,
        "accents": accents,
        "words": words,
        "captions11Char": captions_11,
    }
    transcript_file = out_dir / "transcript.json"
    transcript_file.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps({"ok": True, "transcript": str(transcript_file), "duration": payload["duration"], "wordCount": len(words), "cutCount": len(cut_segments), "accentCount": len(accents), "cutout": cutout_path}, ensure_ascii=False))


if __name__ == "__main__":
    main()
