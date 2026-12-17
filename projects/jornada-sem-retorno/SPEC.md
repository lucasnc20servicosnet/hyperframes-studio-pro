# Spec de Direção Técnica — Vídeo 02 (`jornada-sem-retorno`)

```text
GOAL:    Fazer o gestor de clínica sentir o contraste visceral entre um atendimento pontual isolado e o alívio arquitetônico de uma jornada contínua de valor e acompanhamento, sem uma única palavra escrita na tela.
OUTPUT:  HyperFrames, 1080 x 1920 (9:16), 30 fps, MP4 H.264 High yuv420p bt709.
TIME:    47.253s x 30 = 1418 frames exatos (duração integral da locução original, sem alterações).
LOOK:    Alternância de polaridade editorial SE7EN Gestão:
         - Polaridade Clara (Papel Técnico): #F1F1EF radial-vignette -> #E2E1DC, malha 132px rgba(20,20,20,0.08) + cruzes registro '+', superfícies mármore acetinado branco com bordas 1.5px #D0D0D0 e sombra difusa 0 36px 72px -18px rgba(20,20,20,0.20).
         - Polaridade Escura (Obsidiana/Grafite): #141414 radial -> #211D17, superfícies #262626 com frisos metálicos lineares (#F1F1EF -> #6E6D6A -> #1E1E1D), brilho discreto champagne #AC9472 reservado a conexões e confirmação de valor.
         - ZERO tipografia, ZERO legendas, ZERO números, ZERO marcas-d'água.
OBJECTS: - Silhueta geométrica de paciente (cabeça esférica + busto chanfrado em relevo 3D).
         - Portal arquitetônico chanfrado com prisma dourado de satisfação e aro rastreador.
         - Trilho de jornada segmentado, pontes tracejadas no vazio e conectores Bézier dinâmicos.
         - Escultura WebGL2 Three.js (anéis metálicos concêntricos em bronze champagne roughness 0.48 + 4 pilares prismáticos + trave de esteira iluminada com vértices projetados para SVG tracking overlay).
         - Módulos de soluções complementares em esteira + roda orbital em 5 setores + emblema tríade SE7EN.
MOTION:  5 estágios em cada movimento principal (Antecipação -> Aceleração -> Deslocamento -> Overshoot/Desaceleração -> Estabilização):
         - Curvas nomeadas via CustomEase:
           studioCin ("M0,0 C0.22,0 0.14,1 1,1") para câmeras espaciais e travellings;
           studioEnter ("M0,0 C0.12,0.88 0.22,1.03 1,1") para entradas com overshoot controlado (~4%);
           studioSnap ("M0,0 C0.18,0.96 0.24,1 1,1") para encaixes mecânicos e tracking;
           studioExit ("power3.in") ~45% mais curta que entradas.
         - Parallax em 3 camadas por cena: Foreground 1.4x, Midground 1.0x, Background 0.4x.
         - Tracking procedural em `hf-seek`: coordenadas analíticas / projeção WebGL `Vector3.project(camera)` alimentando retículas, feixes e conectores SVG sem nenhum jitter.
SHOTS:   7 cenas integradas em pistas alternadas (data-track-index 1 e 2) com sobreposição de transição de 0.22s-0.30s:
         - Scene 01 (f0000-0112 | 0.00-3.75s): Portal + paciente atravessando + tracking de satisfação (2.88s).
         - Scene 02 (f0106-0274 | 3.55-9.15s): Match cut -> trilho acompanhando paciente até ruptura sem retorno (3.88-6.00s).
         - Scene 03 (f0267-0450 | 8.90-15.00s): Travelling lateral split (consulta única luminosa vs cadeia incompleta escura + planos recepção).
         - Scene 04 (f0441-0729 | 14.70-24.30s): Mergulho WebGL2 Three.js nos anéis + tracking 3D->SVG sobre 4 pilares + iluminação da esteira (21.17-24.1s).
         - Scene 05 (f0721-0933 | 24.05-31.10s): Morphing e encaixe Bézier de 5 módulos complementares sobre papel técnico (24.33-30.89s).
         - Scene 06 (f0925-1123 | 30.85-37.45s): Contraste "só consultas avulsas" (pico 34.17-35.08s) -> expansão para sistema orbital em 5 pontos.
         - Scene 07 (f1116-1418 | 37.20-47.253s): Contraste "único atendimento" (43.5-45.5s) -> dolly-out 3D WebGL2/SVG até tríade SE7EN estabilizada em 47.253s.
BANNED:  Legendas, qualquer texto ou letra, números inventados, promessas financeiras, partículas soltas sem função, neon/roxo/azul genérico, fades lineares repetitivos, saltos de câmera no corte, elementos fora da zona segura Reels/TikTok/Shorts (y: 288..1248; x: 120..780 abaixo de y=840).
QA:      hyperframes lint/check (0 erros, 0 avisos), snapshot --review + keybeats + seam strips (-0.2s..+0.2s), tracking lock verification, render H.264 strict, ffprobe, volumedetect, hyperframes audio e inspeção visual direta do MP4 final.
```
