# Especificação Técnica — Vídeo 02 (`se7en-jornada-cuidado-pro`)

```text
GOAL:    Fazer o dono de clínica sentir a tensão física entre uma consulta isolada que acaba num abismo e o alívio arquitetônico de uma jornada contínua de cuidado — sem nenhuma palavra, legenda ou número na tela.
OUTPUT:  HyperFrames 0.10.23, 1080 x 1920 (9:16), 30 fps, MP4 H.264 High yuv420p + AAC 48 kHz estéreo intacto.
TIME:    47.253s x 30 fps = 1418 frames exatos (duração original exata da locução da Consultora Alessandra).
LOOK:    Identidade editorial SE7EN Gestão (ASSETS ANIMACOES):
         - Polaridade Clara (Papel Técnico 3D): #F1F1EF (destaque central #FAF9F6 -> borda #E2E1DC), grade arquitetônica em perspectiva 3D (malha fina 27px rgba(20,20,20,0.045) + malha principal 162px rgba(20,20,20,0.14) + cruzes registro '+' de 9px), arcos concêntricos suaves #D0D0D0 (stroke-linecap: round, 8-14px), volumes porcelana acetinados com sombras em camadas.
         - Polaridade Escura (Galeria Obsidiana): #141414 (radial #241F18 -> #141414, sem banding), colunas e canais grafite #262626, barra vertical especular metálica escovada na borda lateral (#F1F1EF -> #8E8C87 -> #1E1E1D), bronze champagne #AC9472 (roughness 0.38, metalness 0.78) reservado a fluxos conectados, confirmações de valor e à Tríade SE7EN.
         - ZERO texto, ZERO letras, ZERO dígitos, ZERO legendas, ZERO logos textuais.
OBJECTS: - Portal arquitetônico monumental (arcos concêntricos + moldura chanfrada) e escultura geométrica do paciente (esfera + busto chanfrado).
         - Trilho de percurso iluminado e precipício de fratura diante de 3 arcos fantasma tracejados em profundidade Z.
         - Diptico arquitetônico partido: módulo superior de consulta única (3 quadrados com check geométrico) vs coluna inferior de 4 soquetes escuros conectados por paquímetro metálico escovado.
         - Câmera WebGL2 Three.js em túnel Z: 3 anéis concêntricos champagne/grafite, 4 pilares prismáticos elevados, trave luminosa da esteira de serviços e vértices projetados 3D->2D para retículas/cabos SVG.
         - Piso técnico inclinado isométrico com 5 módulos escultóricos distintos acoplando por trajetórias Bézier e conectores D3/SVG contínuos.
         - Cubo solitário em rack-focus -> roda arquitetônica de 5 setores radiais (referência direta à geometria circular SE7EN) no pico global 34.17s/35.08s.
         - Giroscópio 3D WebGL2 com 5 esferas orbitais, prisma octaédrico central, nó isolado inferior que se desfaz e estabilização final na Tríade geométrica SE7EN (3 nós conectados com ponto central no ápice).
CAMERA:  Alternância deliberada de planos e movimentos reais de câmera (perspective: 1400px e THREE.PerspectiveCamera FOV 42):
         - Cena 01: Plano médio -> Dolly-in suave sobre o portal (0.00-3.85s)
         - Cena 02: Pan/Truck lateral seguindo o paciente -> Vertigo pullback na ruptura (3.55-9.20s)
         - Cena 03: Tilt vertical descendente ao longo do eixo de desconexão (8.90-15.05s)
         - Cena 04: Z-Tunnel Fly-Through + Micro-órbita WebGL2 Three.js (14.75-24.30s)
         - Cena 05: Plano geral isométrico inclinado com pan diagonal de acompanhamento (24.00-31.05s)
         - Cena 06: Close macro com rack focus -> Dolly-out explosivo no pico global (30.75-37.55s)
         - Cena 07: Órbita contínua WebGL2 + Dolly-out heroico de estabilização (37.25-47.253s)
DEPTH:   3 planos obrigatórios por cena: Background (0.35x parallax + desfoque sutil de profundidade), Midground (1.0x herói arquitetônico dentro de x:100..880, y:260..1240), Foreground (1.55x barra metálica escovada, marcas ópticas de lente, halos bokeh sutis fora de foco).
MOTION:  5 estágios em todo movimento principal (Antecipação -> Aceleração -> Deslocamento -> Desaceleração/Overshoot -> Estabilização + Follow-through):
         - CustomEase se7enLaunch ("M0,0 C0.12,0.88 0.18,1.035 1,1")
         - CustomEase se7enCam   ("M0,0 C0.28,0 0.16,1 1,1")
         - CustomEase se7enSnap  ("M0,0 C0.16,0.96 0.24,1 1,1")
         - CustomEase se7enExit  ("M0,0 C0.48,0 0.85,0.28 1,1")
         - Motion blur óptico determinístico acoplado à velocidade nos whips/dollies rápidos (desaparece completamente em repouso).
TRACKING: Controladores analíticos e projeção Vector3.project(camera) recalculando retículas, cabos Bézier e paquímetros SVG quadro a quadro via GSAP onUpdate (0.0px de deslizamento).
TRANSITIONS: 0 cortes genéricos ou crossfades. Apenas transições causais:
         01->02: Mergulho pelo anel central do portal (Z-zoom + máscara íris centrada no retículo)
         02->03: Lâmina metálica escovada vertical varrendo da direita para a esquerda com blur direcional
         03->04: Empuxo macro pelo eixo da recepção abrindo o primeiro toro 3D WebGL2
         04->05: Expansão radial da trave luminosa da esteira revelando o piso técnico inclinado
         05->06: Rack-focus de fecho fechado sobre o módulo solitário enquanto a iluminação inverte
         06->07: Match-cut orbital do anel de 5 setores para o giroscópio 3D WebGL2
BANNED:  Cartões retangulares pequenos repetitivos com pílula/dock embaixo; fundos vazios sem arquitetura; legendas; palavras/letras/números; neon/roxo/azul genérico; movimentos lineares mecânicos; planos estáticos > 2.5s; herói fora da área segura universal 9:16 (x:120..888 superior / 120..780 inferior, y:288..1248).
AUDIO:   voiceover.wav original intacto (48kHz estéreo, 47.253s) com data-volume="0.90" para pico < -1.0 dBTP sem clipping nem alteração de fala/velocidade.
QA:      hyperframes lint --json, hyperframes check --json (0 erros, 0 avisos), snapshot --review + seam strips, render H.264 High --quality delivery, ffprobe, volumedetect, hyperframes audio e inspeção visual direta de quadros extraídos do MP4 final.
```
