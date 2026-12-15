# SPEC — Silvane Editorial Motion (9:16 Advertising Film)

```text
GOAL:    Deliver an agency-grade 55.488s vertical advertising motion film synced to Silvane's narration,
         translating her message on value, time prosperity, and positioning into clean editorial graphics,
         vector diagrams, checklists, and high-contrast visual metaphors — with zero subtitles.
OUTPUT:  HyperFrames, 1080 x 1920 (9:16 vertical), 30 fps
TIME:    55.488s x 30 fps = 1665 frames (exact ffprobe length of voiceover.wav)
LOOK:    Three cohesive visual worlds derived strictly from ASSETS ANIMACOES (images 01–06), without any
         third-party logos (SE7EN Gestão / Go Better omitted):
         1. Light Alabaster Studio (#F2F2F0 center -> #DFDFDC edge), ink #161616, hairline rgba(22,22,22,0.16),
            giant faint concentric radial arcs (rgba(22,22,22,0.065)), fine-line 2.8px vector icons, tactile
            36px-radius pill frames, and warm bronze #966F3E focal accent.
         2. Deep Obsidian Architectural (#111111 -> #222222), ink #F5F5F3, ascending rounded vertical pillars
            (rgba(255,255,255,0.065)), vertical brushed-silver metallic specular band on right edge (x:876..988),
            outlined editorial pills (1.8px rgba(245,245,243,0.48)), and champagne-bronze #D4B483 highlight.
         3. Dark Warm Bronze Luxury (#2C2115 center -> #120E09 edge), warm ivory #F5EFE6, champagne-bronze
            #D4B483, seeded golden organic flecks, and precision 5-segment D3 circular mandala wheel.
         Typography: Montserrat (700/800 display uppercase + 500 body), Inter (400/600 lists & pills),
         EB Garamond (400/700 editorial accents), JetBrains Mono (600/700 kickers, >=28px floor).
OBJECTS: Geometric orbital rings (Vida/Venda), precision line-art diamond/hands & clock wedge dial,
         three-box tilted checkmark seal, 5-segment radial wheel (Ganhar/Gastar/Investir/Poupar/Doar),
         stacked coins + diamond vector icon, hairline-divided time-allocation checklist, rounded blank
         prompt frame, medical positioning crest + strike bar, connected-nodes emblem + vertical pillars,
         and 02/05/30 min pills converging into multi-year preparation pillars.
MOTION:  Entrances: expo.out / power3.out (0.38s–0.65s); tactile checks: back.out(1.6); SVG paths drawn via
         stroke-dashoffset; radial rings & bars driven continuously via deterministic timeline progress;
         transitions: directional clip-path wipes (0.35s–0.45s, power3.inOut) and radial scale reveals.
AUDIO:   Original voiceover.wav only (48kHz stereo PCM, -18.3 LUFS integrated, -3.5 dBTP, 0 clipping).
         Zero SFX and zero music bed per client specification.
SAFE:    All readable text, icons, pills, checklists, and diagrams constrained to universal vertical safe
         box: y in [288, 1248], x in [120, 770] (below y=840) / [120, 880] (above y=840). Floor >= 28px.
BANNED:  Bottom word-by-word subtitles/captions; third-party logos (SE7EN/Go Better); purple/blue SaaS
         gradients; neon glow/bloom; floating corner HUD chrome; repetitive fade+y-slide on all beats;
         network font or script fetches; CSS filters on media.
QA:      hyperframes lint, hyperframes check --json (0 errors, 0 safe-zone/contrast/floor warnings),
         hyperframes snapshot --review across scene midpoints, cuts, and 360px phone preview,
         final render ffprobe + ffmpeg volumedetect + contact-sheet visual inspection.
```
