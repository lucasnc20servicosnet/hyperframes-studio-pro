#!/usr/bin/env python3
"""
Deterministic local media asset generator for HyperFrames Studio Pro Showcase.
Generates:
  1. assets/video/studio-broll.mp4   (10s, 1920x1080, 30fps, H.264 yuv420p)
  2. assets/audio/studio-score.wav   (10s, 48kHz stereo, normalized ambient electronic bed)
  3. assets/audio/studio-sfx.wav     (10s, 48kHz stereo, transition risers/impacts at 3.0s, 6.5s, 9.0s)
  4. assets/lottie/orbital-badge.json (90 frames @ 30fps vector Lottie animation)
Zero external API calls, zero paid services, 100% reproducible.
"""

from __future__ import annotations

import json
import math
import os
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
VIDEO_DIR = ASSETS / "video"
AUDIO_DIR = ASSETS / "audio"
LOTTIE_DIR = ASSETS / "lottie"

SR = 48000
DURATION = 10.0
N_SAMPLES = int(SR * DURATION)


def ensure_dirs() -> None:
    for d in (VIDEO_DIR, AUDIO_DIR, LOTTIE_DIR):
        d.mkdir(parents=True, exist_ok=True)


def generate_score() -> Path:
    t = np.linspace(0.0, DURATION, N_SAMPLES, endpoint=False, dtype=np.float64)

    # 120 BPM chord progression across 10s (4 bars: 0-2.5s, 2.5-5.0s, 5.0-7.5s, 7.5-10.0s)
    chords = [
        [146.83, 220.00, 261.63, 329.63, 440.00],  # Dm9
        [116.54, 174.61, 220.00, 293.66, 349.23],  # Bbmaj7
        [174.61, 220.00, 261.63, 329.63, 440.00],  # Fmaj7
        [130.81, 196.00, 246.94, 329.63, 392.00],  # C6/9
    ]
    roots = [73.42, 58.27, 87.31, 65.41]

    left = np.zeros(N_SAMPLES, dtype=np.float64)
    right = np.zeros(N_SAMPLES, dtype=np.float64)

    seg_samples = N_SAMPLES // 4
    for idx, freqs in enumerate(chords):
        s0 = idx * seg_samples
        s1 = N_SAMPLES if idx == 3 else (idx + 1) * seg_samples
        lt = t[s0:s1] - t[s0]
        seg_len = (s1 - s0) / SR

        # Smooth crossfade envelope per bar
        env = np.minimum(1.0, lt / 0.18) * np.minimum(1.0, (seg_len - lt) / 0.18)
        pad_l = np.zeros_like(lt)
        pad_r = np.zeros_like(lt)
        for k, f in enumerate(freqs):
            detune = 1.0 + (k - 2) * 0.0022
            pan_l = 0.55 + 0.25 * math.sin(k * 1.1)
            pan_r = 1.10 - pan_l
            osc = (
                0.65 * np.sin(2.0 * np.pi * f * detune * lt)
                + 0.22 * np.sin(2.0 * np.pi * (f * 2.0) * detune * lt + 0.4)
                + 0.13 * np.sin(2.0 * np.pi * (f * 0.5) * lt)
            )
            pad_l += osc * pan_l
            pad_r += osc * pan_r

        # Warm sub bass pulse synced to 120 BPM (0.5s quarter notes)
        beat_phase = np.mod(lt, 0.5)
        bass_env = np.exp(-beat_phase * 5.2) * (1.0 - np.exp(-beat_phase * 140.0))
        sub = np.sin(2.0 * np.pi * roots[idx] * lt) * bass_env * 0.72

        left[s0:s1] += (pad_l * 0.14 * env) + sub
        right[s0:s1] += (pad_r * 0.14 * env) + sub

    # Subtle deterministic melodic arpeggio shimmer (16th-note grid)
    rng = np.random.default_rng(2026)
    step = 0.25
    arp_notes = [587.33, 659.25, 880.00, 783.99, 659.25, 523.25, 587.33, 698.46]
    for n in range(int(DURATION / step)):
        t_start = n * step
        s0 = int(t_start * SR)
        dur = min(0.32, DURATION - t_start)
        s1 = s0 + int(dur * SR)
        if s1 <= s0:
            continue
        lt = np.linspace(0.0, dur, s1 - s0, endpoint=False)
        freq = arp_notes[n % len(arp_notes)]
        pluck_env = np.exp(-lt * 11.0) * (1.0 - np.exp(-lt * 320.0))
        tone = (
            np.sin(2.0 * np.pi * freq * lt)
            + 0.3 * np.sin(2.0 * np.pi * freq * 2.0 * lt)
        ) * pluck_env * 0.11
        pan = 0.35 + 0.3 * math.sin(n * 0.9)
        left[s0:s1] += tone * (1.0 - pan)
        right[s0:s1] += tone * pan

    # Subtle rhythmic shaker texture on offbeats
    for n in range(int(DURATION / 0.5)):
        t_hit = n * 0.5 + 0.25
        if t_hit >= DURATION - 0.1:
            continue
        s0 = int(t_hit * SR)
        dur = 0.045
        s1 = min(N_SAMPLES, s0 + int(dur * SR))
        lt = np.linspace(0.0, (s1 - s0) / SR, s1 - s0, endpoint=False)
        noise = rng.normal(0.0, 1.0, size=s1 - s0)
        # simple high-pass via diff
        hp = np.diff(noise, prepend=0.0)
        shaker = hp * np.exp(-lt * 70.0) * 0.035
        left[s0:s1] += shaker * 0.9
        right[s0:s1] += shaker * 1.1

    # Global master fade-in / fade-out and soft limiting
    master_env = np.minimum(1.0, t / 0.25) * np.minimum(1.0, (DURATION - t) / 0.65)
    stereo = np.stack([left * master_env, right * master_env], axis=1)
    peak = np.max(np.abs(stereo))
    if peak > 0:
        stereo = stereo * (0.45 / peak)
    stereo = np.tanh(stereo * 1.15) * 0.45

    out_path = AUDIO_DIR / "studio-score.wav"
    sf.write(out_path, stereo.astype(np.float32), SR, subtype="PCM_16")
    return out_path


def generate_sfx() -> Path:
    rng = np.random.default_rng(777)
    left = np.zeros(N_SAMPLES, dtype=np.float64)
    right = np.zeros(N_SAMPLES, dtype=np.float64)

    def add_riser_impact(hit_time: float, pitch_hz: float) -> None:
        # 0.7s riser before hit_time + 0.8s sub-drop & chime after hit_time
        r_start = max(0.0, hit_time - 0.65)
        s0 = int(r_start * SR)
        s_hit = int(hit_time * SR)
        if s_hit > s0:
            lt = np.linspace(0.0, (s_hit - s0) / SR, s_hit - s0, endpoint=False)
            prog = lt / ((s_hit - s0) / SR)
            noise = rng.normal(0.0, 1.0, size=s_hit - s0)
            sweep_osc = np.sin(2.0 * np.pi * (120.0 + 900.0 * (prog ** 2)) * lt)
            riser = (0.35 * noise + 0.65 * sweep_osc) * (prog ** 2.4) * 0.16
            left[s0:s_hit] += riser
            right[s0:s_hit] += riser

        # Sub impact + crystalline bell at hit_time
        dur = min(0.85, DURATION - hit_time)
        if dur > 0.05:
            s1 = s_hit + int(dur * SR)
            lt = np.linspace(0.0, dur, s1 - s_hit, endpoint=False)
            freq_drop = 120.0 * np.exp(-lt * 7.5) + 42.0
            phase = 2.0 * np.pi * np.cumsum(freq_drop) / SR
            sub_hit = np.sin(phase) * np.exp(-lt * 4.5) * 0.55
            bell = (
                np.sin(2.0 * np.pi * pitch_hz * lt)
                + 0.35 * np.sin(2.0 * np.pi * pitch_hz * 2.0 * lt)
            ) * np.exp(-lt * 6.5) * (1.0 - np.exp(-lt * 300.0)) * 0.22
            left[s_hit:s1] += sub_hit + bell * 1.05
            right[s_hit:s1] += sub_hit + bell * 0.95

    add_riser_impact(3.0, 880.0)
    add_riser_impact(6.5, 1174.66)

    # Opening shimmer at t=0.05s
    s0 = int(0.05 * SR)
    s1 = s0 + int(0.7 * SR)
    lt = np.linspace(0.0, 0.7, s1 - s0, endpoint=False)
    open_chime = np.sin(2.0 * np.pi * 587.33 * lt) * np.exp(-lt * 5.0) * (1.0 - np.exp(-lt * 200.0)) * 0.22
    left[s0:s1] += open_chime
    right[s0:s1] += open_chime

    stereo = np.stack([left, right], axis=1)
    peak = np.max(np.abs(stereo))
    if peak > 0:
        stereo = stereo * (0.48 / peak)

    out_path = AUDIO_DIR / "studio-sfx.wav"
    sf.write(out_path, stereo.astype(np.float32), SR, subtype="PCM_16")
    return out_path


def generate_broll_video() -> Path:
    """
    Render a rich 1920x1080 30fps procedural studio B-roll video locally using
    FFmpeg's fast rawvideo pipe from vectorized NumPy frames (supersampled/smooth
    aurora waves + geometric grid + sweeping studio scan beam).
    """
    width, height, fps = 1920, 1080, 30
    total_frames = int(DURATION * fps)
    out_path = VIDEO_DIR / "studio-broll.mp4"

    # Work at 960x540 in NumPy and let FFmpeg lanczos upscale cleanly to 1920x1080
    # for blazing fast, silky-smooth deterministic generation on 2 vCPUs.
    w, h = 960, 540
    x = np.linspace(-1.0, 1.0, w, dtype=np.float32)[None, :]
    y = np.linspace(-1.0, 1.0, h, dtype=np.float32)[:, None]
    r2 = x * x + y * y

    cmd = [
        "ffmpeg",
        "-y",
        "-f", "rawvideo",
        "-vcodec", "rawvideo",
        "-pix_fmt", "rgb24",
        "-s", f"{w}x{h}",
        "-r", str(fps),
        "-i", "-",
        "-vf", f"scale={width}:{height}:flags=lanczos,format=yuv420p",
        "-c:v", "libx264",
        "-preset", "medium",
        "-crf", "16",
        "-movflags", "+faststart",
        str(out_path),
    ]

    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    assert proc.stdin is not None

    # Precompute perspective grid pattern
    grid_x = np.exp(-((np.abs(np.sin(x * np.pi * 8.0))) ** 0.35) * 8.0)
    grid_y = np.exp(-((np.abs(np.sin(y * np.pi * 4.5))) ** 0.35) * 8.0)
    grid = np.maximum(grid_x, grid_y) * 0.22

    for frame_idx in range(total_frames):
        t = frame_idx / fps
        phase = t * 0.85

        wave1 = 0.5 + 0.5 * np.sin(x * 3.1 + y * 1.9 + phase * 1.4)
        wave2 = 0.5 + 0.5 * np.cos(x * 2.2 - y * 3.4 - phase * 1.1)
        ribbon = np.exp(-((y - 0.32 * np.sin(x * 2.6 + phase * 1.7)) ** 2) * 14.0)
        ribbon2 = np.exp(-((y + 0.28 * np.cos(x * 2.1 - phase * 1.3)) ** 2) * 18.0)

        # Sweeping vertical telemetry light beam
        beam_pos = -1.2 + 2.4 * ((t / DURATION) * 1.6 % 1.0)
        beam = np.exp(-((x - beam_pos) ** 2) * 32.0) * 0.35

        vignette = np.clip(1.18 - 0.52 * r2, 0.25, 1.0)

        red = (0.04 + 0.08 * wave2 + 0.28 * ribbon2 + 0.14 * beam + 0.12 * grid) * vignette
        green = (0.07 + 0.20 * wave1 + 0.55 * ribbon + 0.22 * ribbon2 + 0.34 * beam + 0.26 * grid) * vignette
        blue = (0.14 + 0.38 * wave1 + 0.30 * wave2 + 0.78 * ribbon + 0.52 * ribbon2 + 0.45 * beam + 0.38 * grid) * vignette

        rgb = np.stack([red, green, blue], axis=-1)
        rgb = np.clip(rgb * 255.0, 0, 255).astype(np.uint8)
        proc.stdin.write(rgb.tobytes())

    proc.stdin.close()
    stderr = proc.stderr.read().decode("utf-8", errors="replace") if proc.stderr else ""
    rc = proc.wait()
    if rc != 0:
        raise RuntimeError(f"ffmpeg failed ({rc}): {stderr}")
    return out_path


def generate_lottie_badge() -> Path:
    """
    Generate a clean 3.0s (90 frames @ 30fps) Bodymovin Lottie JSON vector emblem
    with rotating orbital ring, orbiting star diamond, and pulsing center core.
    Uses complete Bodymovin v5 keyframe objects (i/o/s/e) and valid shape geometry.
    """
    def kf_linear(t0: int, s0: list[float], t1: int, s1: list[float]) -> list[dict]:
        dim = len(s0)
        return [
            {
                "t": t0,
                "s": s0,
                "e": s1,
                "i": {"x": [0.667] * dim, "y": [1.0] * dim},
                "o": {"x": [0.333] * dim, "y": [0.0] * dim},
            },
            {"t": t1, "s": s1},
        ]

    tr_default = {
        "ty": "tr",
        "p": {"a": 0, "k": [0, 0]},
        "a": {"a": 0, "k": [0, 0]},
        "s": {"a": 0, "k": [100, 100]},
        "r": {"a": 0, "k": 0},
        "o": {"a": 0, "k": 100},
        "sk": {"a": 0, "k": 0},
        "sa": {"a": 0, "k": 0},
    }

    lottie = {
        "v": "5.9.0",
        "fr": 30,
        "ip": 0,
        "op": 90,
        "w": 240,
        "h": 240,
        "nm": "HyperFramesOrbitalBadge",
        "ddd": 0,
        "assets": [],
        "layers": [
            {
                "ddd": 0,
                "ind": 1,
                "ty": 4,
                "nm": "OuterRing",
                "sr": 1,
                "ks": {
                    "o": {"a": 0, "k": 100},
                    "r": {"a": 1, "k": kf_linear(0, [0], 90, [360])},
                    "p": {"a": 0, "k": [120, 120, 0]},
                    "a": {"a": 0, "k": [0, 0, 0]},
                    "s": {"a": 0, "k": [100, 100, 100]},
                },
                "ao": 0,
                "shapes": [
                    {
                        "ty": "gr",
                        "it": [
                            {
                                "ty": "el",
                                "d": 1,
                                "p": {"a": 0, "k": [0, 0]},
                                "s": {"a": 0, "k": [184, 184]},
                                "nm": "RingPath",
                            },
                            {
                                "ty": "st",
                                "c": {"a": 0, "k": [0.22, 0.74, 0.97, 1]},
                                "o": {"a": 0, "k": 100},
                                "w": {"a": 0, "k": 6},
                                "lc": 2,
                                "lj": 2,
                                "ml": 4,
                                "d": [
                                    {"n": "d", "nm": "dash", "v": {"a": 0, "k": 34}},
                                    {"n": "g", "nm": "gap", "v": {"a": 0, "k": 18}},
                                ],
                                "nm": "Stroke",
                            },
                            tr_default,
                        ],
                        "nm": "OuterGroup",
                    }
                ],
                "ip": 0,
                "op": 90,
                "st": 0,
            },
            {
                "ddd": 0,
                "ind": 2,
                "ty": 4,
                "nm": "InnerRing",
                "sr": 1,
                "ks": {
                    "o": {"a": 0, "k": 90},
                    "r": {"a": 1, "k": kf_linear(0, [0], 90, [-360])},
                    "p": {"a": 0, "k": [120, 120, 0]},
                    "a": {"a": 0, "k": [0, 0, 0]},
                    "s": {"a": 0, "k": [100, 100, 100]},
                },
                "ao": 0,
                "shapes": [
                    {
                        "ty": "gr",
                        "it": [
                            {
                                "ty": "el",
                                "d": 1,
                                "p": {"a": 0, "k": [0, 0]},
                                "s": {"a": 0, "k": [132, 132]},
                                "nm": "InnerPath",
                            },
                            {
                                "ty": "st",
                                "c": {"a": 0, "k": [0.96, 0.62, 0.04, 1]},
                                "o": {"a": 0, "k": 100},
                                "w": {"a": 0, "k": 4},
                                "lc": 2,
                                "lj": 2,
                                "ml": 4,
                                "d": [
                                    {"n": "d", "nm": "dash", "v": {"a": 0, "k": 80}},
                                    {"n": "g", "nm": "gap", "v": {"a": 0, "k": 40}},
                                ],
                                "nm": "InnerStroke",
                            },
                            tr_default,
                        ],
                        "nm": "InnerGroup",
                    }
                ],
                "ip": 0,
                "op": 90,
                "st": 0,
            },
            {
                "ddd": 0,
                "ind": 3,
                "ty": 4,
                "nm": "OrbitingDot",
                "sr": 1,
                "ks": {
                    "o": {"a": 0, "k": 100},
                    "r": {"a": 1, "k": kf_linear(0, [0], 90, [-360])},
                    "p": {"a": 0, "k": [120, 120, 0]},
                    "a": {"a": 0, "k": [0, 0, 0]},
                    "s": {"a": 0, "k": [100, 100, 100]},
                },
                "ao": 0,
                "shapes": [
                    {
                        "ty": "gr",
                        "it": [
                            {
                                "ty": "el",
                                "d": 1,
                                "p": {"a": 0, "k": [0, -66]},
                                "s": {"a": 0, "k": [20, 20]},
                                "nm": "OrbDot",
                            },
                            {
                                "ty": "fl",
                                "c": {"a": 0, "k": [0.98, 0.75, 0.14, 1]},
                                "o": {"a": 0, "k": 100},
                                "r": 1,
                                "nm": "OrbFill",
                            },
                            tr_default,
                        ],
                        "nm": "OrbGroup",
                    }
                ],
                "ip": 0,
                "op": 90,
                "st": 0,
            },
            {
                "ddd": 0,
                "ind": 4,
                "ty": 4,
                "nm": "CorePulse",
                "sr": 1,
                "ks": {
                    "o": {"a": 0, "k": 100},
                    "r": {"a": 0, "k": 45},
                    "p": {"a": 0, "k": [120, 120, 0]},
                    "a": {"a": 0, "k": [0, 0, 0]},
                    "s": {
                        "a": 1,
                        "k": [
                            {
                                "t": 0,
                                "s": [78, 78, 100],
                                "e": [116, 116, 100],
                                "i": {"x": [0.667, 0.667, 0.667], "y": [1, 1, 1]},
                                "o": {"x": [0.333, 0.333, 0.333], "y": [0, 0, 0]},
                            },
                            {
                                "t": 45,
                                "s": [116, 116, 100],
                                "e": [78, 78, 100],
                                "i": {"x": [0.667, 0.667, 0.667], "y": [1, 1, 1]},
                                "o": {"x": [0.333, 0.333, 0.333], "y": [0, 0, 0]},
                            },
                            {"t": 90, "s": [78, 78, 100]},
                        ],
                    },
                },
                "ao": 0,
                "shapes": [
                    {
                        "ty": "gr",
                        "it": [
                            {
                                "ty": "rc",
                                "d": 1,
                                "s": {"a": 0, "k": [52, 52]},
                                "p": {"a": 0, "k": [0, 0]},
                                "r": {"a": 0, "k": 10},
                                "nm": "CoreSquare",
                            },
                            {
                                "ty": "fl",
                                "c": {"a": 0, "k": [0.22, 0.74, 0.97, 1]},
                                "o": {"a": 0, "k": 95},
                                "r": 1,
                                "nm": "CoreFill",
                            },
                            tr_default,
                        ],
                        "nm": "CoreGroup",
                    }
                ],
                "ip": 0,
                "op": 90,
                "st": 0,
            },
        ],
    }
    out_path = LOTTIE_DIR / "orbital-badge.json"
    out_path.write_text(json.dumps(lottie, indent=2), encoding="utf-8")
    return out_path


def main() -> None:
    ensure_dirs()
    score_path = generate_score()
    sfx_path = generate_sfx()
    broll_path = generate_broll_video()
    lottie_path = generate_lottie_badge()
    print(f"Generated:\n  - {score_path}\n  - {sfx_path}\n  - {broll_path}\n  - {lottie_path}")


if __name__ == "__main__":
    main()
