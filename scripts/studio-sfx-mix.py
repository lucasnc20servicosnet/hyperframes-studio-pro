#!/usr/bin/env python3
"""
HyperFrames Studio Pro — Multitrack Sound Design, Foley SFX & Sidechain BGM Engine.

Combines real studio SFX assets bundled in `.agents/skills/media-use/audio/assets/sfx/`
with deep analog sub-drops, stereo sweeps, and vocal-ducked cinematic BGM + beat-drop silences.

Outputs separate stems ready for `<audio>` tracks in HyperFrames:
  - assets/audio/bgm-bed.wav   (48kHz stereo, auto-ducked under speech + beat-drop cuts)
  - assets/audio/sfx-bus.wav   (48kHz stereo, frame-accurate transitions/impacts/ticks)
"""

from __future__ import annotations

import argparse
import json
import math
import subprocess
from pathlib import Path
from typing import Any

import numpy as np
import soundfile as sf

REPO_ROOT = Path(__file__).resolve().parent.parent
BUNDLED_SFX_DIR = REPO_ROOT / ".agents" / "skills" / "media-use" / "audio" / "assets" / "sfx"
SR = 48000


def decode_audio_stereo(path: Path) -> np.ndarray:
    cmd = [
        "ffmpeg",
        "-v",
        "error",
        "-i",
        str(path),
        "-f",
        "f32le",
        "-acodec",
        "pcm_f32le",
        "-ac",
        "2",
        "-ar",
        str(SR),
        "-",
    ]
    proc = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    if proc.returncode != 0:
        raise RuntimeError(f"Failed decoding {path}: {proc.stderr.decode('utf-8', 'replace')}")
    arr = np.frombuffer(proc.stdout, dtype=np.float32)
    return arr.reshape(-1, 2).astype(np.float64)


def load_sfx_bank() -> dict[str, np.ndarray]:
    bank: dict[str, np.ndarray] = {}
    if BUNDLED_SFX_DIR.exists():
        for mp3 in sorted(BUNDLED_SFX_DIR.glob("*.mp3")):
            bank[mp3.stem] = decode_audio_stereo(mp3)
    return bank


def place_sample(bus: np.ndarray, sample: np.ndarray, time_sec: float, gain: float = 0.5, pan: float = 0.0) -> None:
    s0 = max(0, int(round(time_sec * SR)))
    if s0 >= len(bus):
        return
    n = min(len(sample), len(bus) - s0)
    if n <= 0:
        return
    l_gain = gain * math.cos((pan + 1.0) * math.pi * 0.25) * 1.414
    r_gain = gain * math.sin((pan + 1.0) * math.pi * 0.25) * 1.414
    bus[s0 : s0 + n, 0] += sample[:n, 0] * l_gain
    bus[s0 : s0 + n, 1] += sample[:n, 1] * r_gain


def add_analog_sub_drop(bus: np.ndarray, time_sec: float, gain: float = 0.45, dur: float = 0.75) -> None:
    s0 = max(0, int(round(time_sec * SR)))
    n = min(int(dur * SR), len(bus) - s0)
    if n <= 64:
        return
    lt = np.linspace(0.0, n / SR, n, endpoint=False)
    freq = 108.0 * np.exp(-lt * 8.2) + 39.0
    phase = 2.0 * np.pi * np.cumsum(freq) / SR
    env = (1.0 - np.exp(-lt * 260.0)) * np.exp(-lt * 4.4)
    wave = np.tanh(np.sin(phase) * 1.35) * env * gain
    bus[s0 : s0 + n, 0] += wave
    bus[s0 : s0 + n, 1] += wave


def compute_vocal_duck_envelope(voice: np.ndarray, beat_drops: list[list[float]]) -> np.ndarray:
    n = len(voice)
    mono = np.mean(np.abs(voice), axis=1)
    # 50ms moving RMS window
    win = int(0.05 * SR)
    kernel = np.ones(win, dtype=np.float64) / max(1, win)
    env = np.convolve(mono, kernel, mode="same")
    speaking = (env > 0.018).astype(np.float64)

    # Asymmetric smoothing: fast attack (45ms) when voice enters, smooth release (380ms)
    duck = np.ones(n, dtype=np.float64)
    att = math.exp(-1.0 / (0.045 * SR))
    rel = math.exp(-1.0 / (0.380 * SR))
    state = 0.0
    for i in range(n):
        target = speaking[i]
        if target > state:
            state = att * state + (1.0 - att) * target
        else:
            state = rel * state + (1.0 - rel) * target
        # Under voice: 0.24 (-12.4dB relative to non-speaking bed), in pauses: 0.78
        duck[i] = 0.78 - 0.54 * state

    # Dramatic beat-drop silence windows right before major punchlines
    for d0, d1 in beat_drops:
        i0 = max(0, int(d0 * SR))
        i1 = min(n, int(d1 * SR))
        if i1 > i0:
            fade = min(int(0.03 * SR), (i1 - i0) // 3)
            duck[i0:i1] = 0.0
            if fade > 2:
                duck[i0 : i0 + fade] = np.linspace(duck[max(0, i0 - 1)], 0.0, fade)
                duck[i1 - fade : i1] = np.linspace(0.0, 0.78, fade)

    return duck


def generate_cinematic_bgm(n_samples: int, bpm: float = 108.0, mood: str = "editorial-pulse") -> np.ndarray:
    dur = n_samples / SR
    t = np.linspace(0.0, dur, n_samples, endpoint=False, dtype=np.float64)
    rng = np.random.default_rng(202612)

    if mood == "dark-luxury":
        chords = [
            [110.00, 164.81, 196.00, 246.94, 329.63],  # Am9
            [87.31, 130.81, 174.61, 220.00, 261.63],   # Fmaj7
            [98.00, 146.83, 196.00, 246.94, 293.66],   # G6
            [82.41, 123.47, 164.81, 196.00, 246.94],   # Em7
        ]
        roots = [55.00, 43.65, 49.00, 41.20]
    else:
        chords = [
            [146.83, 220.00, 261.63, 329.63, 440.00],  # Dm9
            [116.54, 174.61, 220.00, 293.66, 349.23],  # Bbmaj7
            [98.00, 146.83, 174.61, 220.00, 293.66],   # Gm9
            [110.00, 164.81, 207.65, 261.63, 329.63],  # A7alt/C
        ]
        roots = [73.42, 58.27, 49.00, 55.00]

    beat_sec = 60.0 / bpm
    bar_sec = beat_sec * 4.0
    left = np.zeros(n_samples, dtype=np.float64)
    right = np.zeros(n_samples, dtype=np.float64)

    n_bars = max(1, math.ceil(dur / bar_sec))
    for b in range(n_bars):
        s0 = int(b * bar_sec * SR)
        s1 = min(n_samples, int((b + 1) * bar_sec * SR))
        if s1 <= s0:
            continue
        lt = t[s0:s1] - t[s0]
        seg_d = (s1 - s0) / SR
        env = np.minimum(1.0, lt / 0.14) * np.minimum(1.0, np.maximum(0.0, seg_d - lt) / 0.14)
        freqs = chords[b % len(chords)]
        root_f = roots[b % len(roots)]

        pad_l = np.zeros_like(lt)
        pad_r = np.zeros_like(lt)
        for k, f in enumerate(freqs):
            detune = 1.0 + (k - 2) * 0.0018
            pan_l = 0.52 + 0.28 * math.sin(k * 1.3 + b * 0.5)
            pan_r = 1.08 - pan_l
            osc = (
                0.70 * np.sin(2.0 * np.pi * f * detune * lt)
                + 0.20 * np.sin(2.0 * np.pi * (f * 2.0) * lt + 0.3)
            )
            # Warm low-pass rolloff on higher voices
            atten = 1.0 / (1.0 + 0.35 * k)
            pad_l += osc * pan_l * atten
            pad_r += osc * pan_r * atten

        # Warm pulsing heartbeat bass on quarter beats
        beat_phase = np.mod(lt, beat_sec)
        bass_env = np.exp(-beat_phase * 5.8) * (1.0 - np.exp(-beat_phase * 150.0))
        sub = np.sin(2.0 * np.pi * root_f * lt) * bass_env * 0.62

        left[s0:s1] += pad_l * 0.12 * env + sub
        right[s0:s1] += pad_r * 0.12 * env + sub

    # Subtle minimal felt-piano / pluck pulse on 8th notes
    step = beat_sec * 0.5
    motif = [440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 440.0, 392.0]
    for idx in range(int(dur / step)):
        t_hit = idx * step
        s0 = int(t_hit * SR)
        d_note = min(0.28, dur - t_hit)
        s1 = s0 + int(d_note * SR)
        if s1 <= s0:
            continue
        lt = np.linspace(0.0, d_note, s1 - s0, endpoint=False)
        f = motif[idx % len(motif)]
        p_env = np.exp(-lt * 12.5) * (1.0 - np.exp(-lt * 260.0))
        note = np.sin(2.0 * np.pi * f * lt) * p_env * 0.085
        pan = 0.32 + 0.36 * math.sin(idx * 0.85)
        left[s0:s1] += note * (1.0 - pan)
        right[s0:s1] += note * pan

    # Micro organic vinyl/room texture
    tex = rng.normal(0.0, 0.0025, size=n_samples)
    master_fade = np.minimum(1.0, t / 0.25) * np.minimum(1.0, np.maximum(0.0, dur - t) / 0.7)
    stereo = np.stack([(left + tex) * master_fade, (right - tex) * master_fade], axis=1)
    peak = float(np.max(np.abs(stereo)))
    if peak > 0:
        stereo = stereo * (0.34 / peak)
    return stereo


def main() -> None:
    ap = argparse.ArgumentParser(description="Multitrack SFX & Sidechain BGM Generator for HyperFrames")
    ap.add_argument("--voice", required=True, help="Path to mastered voiceover.wav")
    ap.add_argument("--out-dir", required=True, help="Output audio directory (e.g. projects/<p>/assets/audio)")
    ap.add_argument("--plan", required=True, help="JSON sound design plan (cues, beatDrops, bpm, mood)")
    args = ap.parse_args()

    voice_path = Path(args.voice).resolve()
    out_dir = Path(args.out_dir).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)
    plan: dict[str, Any] = json.loads(Path(args.plan).read_text(encoding="utf-8"))

    voice = decode_audio_stereo(voice_path)
    n_samples = len(voice)
    bank = load_sfx_bank()

    bpm = float(plan.get("bpm", 108.0))
    mood = str(plan.get("mood", "dark-luxury"))
    beat_drops: list[list[float]] = plan.get("beatDrops", [])

    # 1. Generate BGM + vocal sidechain ducking + dramatic silence beat-drops
    bgm = generate_cinematic_bgm(n_samples, bpm=bpm, mood=mood)
    duck_env = compute_vocal_duck_envelope(voice, beat_drops)
    bgm_ducked = bgm * duck_env[:, None]

    # 2. Assemble frame-accurate SFX bus using real studio samples + analog sub drops
    sfx_bus = np.zeros((n_samples, 2), dtype=np.float64)
    placed_cues: list[dict[str, Any]] = []
    for cue in plan.get("cues", []):
        t_sec = float(cue["time"])
        kind = str(cue["type"])
        gain = float(cue.get("gain", 0.42))
        pan = float(cue.get("pan", 0.0))

        if kind == "sub-drop":
            add_analog_sub_drop(sfx_bus, t_sec, gain=gain)
            if "impact-bass-1" in bank:
                place_sample(sfx_bus, bank["impact-bass-1"], t_sec, gain=gain * 0.55, pan=pan)
        elif kind == "riser-hit":
            if "riser" in bank:
                riser_dur = len(bank["riser"]) / SR
                place_sample(sfx_bus, bank["riser"], max(0.0, t_sec - min(0.85, riser_dur * 0.55)), gain=gain * 0.45, pan=pan)
            add_analog_sub_drop(sfx_bus, t_sec, gain=gain * 0.85)
            if "whoosh-cinematic" in bank:
                place_sample(sfx_bus, bank["whoosh-cinematic"], max(0.0, t_sec - 0.12), gain=gain * 0.72, pan=pan)
        elif kind in bank:
            place_sample(sfx_bus, bank[kind], t_sec, gain=gain, pan=pan)
        else:
            # Fallback to closest sample
            fallback = "whoosh-short" if "whoosh" in kind else ("click-soft" if "tick" in kind else "pop")
            if fallback in bank:
                place_sample(sfx_bus, bank[fallback], t_sec, gain=gain, pan=pan)

        placed_cues.append({"time": t_sec, "type": kind, "gain": gain})

    # Soft master bus ceiling check (voice + bgm_ducked + sfx_bus < -1.2 dBTP)
    sfx_bus = np.tanh(sfx_bus * 1.1) * 0.68
    summed = voice * 0.90 + bgm_ducked * 0.85 + sfx_bus * 0.90
    peak = float(np.max(np.abs(summed)))
    if peak > 0.86:
        scale = 0.85 / peak
        bgm_ducked *= scale
        sfx_bus *= scale
        summed = voice * 0.90 + bgm_ducked * 0.85 + sfx_bus * 0.90
        peak = float(np.max(np.abs(summed)))

    bgm_path = out_dir / "bgm-bed.wav"
    sfx_path = out_dir / "sfx-bus.wav"
    sf.write(str(bgm_path), bgm_ducked.astype(np.float32), SR, subtype="PCM_16")
    sf.write(str(sfx_path), sfx_bus.astype(np.float32), SR, subtype="PCM_16")

    peak_db = round(20.0 * math.log10(max(1e-9, peak)), 2)
    print(
        json.dumps(
            {
                "ok": True,
                "bgm": str(bgm_path),
                "sfx": str(sfx_path),
                "cueCount": len(placed_cues),
                "beatDrops": beat_drops,
                "estimatedMixPeakDb": peak_db,
                "loadedBundledSfx": sorted(bank.keys()),
            },
            ensure_ascii=False,
        )
    )


if __name__ == "__main__":
    main()
