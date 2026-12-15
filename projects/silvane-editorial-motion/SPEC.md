# SPEC — Silvane Editorial Motion v2 (Centered 3D Relief & Fluidity)

```text
GOAL:    Deliver a centered, agency-grade 55.488s vertical advertising film synced to Silvane's narration,
         upgraded with true 3D perspective depth, tactile embossed/beveled surface relief, specular lighting
         sweeps, and silky After Effects CustomEase fluidity — with zero subtitles.
OUTPUT:  HyperFrames, 1080 x 1920 (9:16 vertical), 30 fps
TIME:    55.488s x 30 fps = 1665 frames (exact ffprobe length of voiceover.wav)
LAYOUT:  100% Centered Symmetry along x = 540px (stage left: 192px, width: 696px, align-items: center,
         text-align: center; vertical spine y: 296..1236 inside universal 9:16 safe band).
DEPTH:   3-plane optical parallax inside perspective: 1400px camera rig:
         1. Background (-Z): sculpted embossed rings / symmetrical 3D cylindrical obsidian columns /
            warm volumetric bronze radial stage moving at 0.35x parallax.
         2. Midground (Z=0): tactile ceramic alabaster plaques, anodized dark metal cards, sculpted SVG
            relief icons with <feDropShadow> and metallic gradients, and animated specular light sweeps.
         3. Foreground (+Z): soft out-of-focus bokeh orbs drifting at 1.4x parallax (data-layout-ignore).
MOTION:  GSAP CustomEase ("aeExpo": M0,0 C0.12,0.92 0.22,1 1,1; "aeFlow": M0,0 C0.65,0 0.35,1 1,1);
         continuous gentle camera orbit/scale drift across every scene; organic radial iris & 3D Z-push
         depth transitions instead of flat rectangular wipes.
AUDIO:   Original voiceover.wav only (48kHz stereo PCM, -18.3 LUFS, -3.5 dBTP, 0 clipping).
BANNED:  Off-center left-aligned layout; flat 2D CSS borders without relief/shadows; harsh box wipes;
         subtitles/captions; third-party logos; network fetches.
```
