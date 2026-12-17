# Review & QA — Vídeo 02 (`se7en-jornada-cuidado-pro`)

## Direção Criativa & Alternativas
- **Linha escolhida:** *O Fio Contínuo da Arquitetura Clínica* (`STORYLINES.md` Opção A) — cadeia contínua objeto-a-objeto e voo em profundidade Z conectando portais, ruptura no abismo, díptico vertical, túnel WebGL2 Three.js, cascata isométrica Bézier, roda radial em 5 setores no pico global e giroscópio 3D com Tríade SE7EN.
- **Alternativas documentadas (não construídas):** Opção B (*O Mecanismo de Relógio do Valor Contínuo*) e Opção C (*Escultura de Luz e Sombra em Corte Transversal*).

## Notas de Revisão & Correções Executadas
- **Passagem 1 (`out/review-pass-1/`):**
  - `t=3.55s · seam-01`: mergulho do portal na Cena 01 começava tarde demais (`3.30s`) → antecipado para `2.95s` e íris da Cena 02 centralizada em `(50% 38.5%)`.
  - `t=14.75s · seam-05`: portas laterais pretas da Cena 03 deslizavam sobre o quadro → substituídas por abertura limpa das metades superior/inferior revelando o túnel 3D da Cena 04.
  - `t=15.09–23.94s & 37.65–44.25s · craft`: `dead_stretch` falso-positivo em cenas Three.js por `data-layout-ignore="true"` cobrir todo o SVG de tracking → movido `data-layout-ignore` apenas para linhas estáticas mantendo as retículas 3D->2D observáveis.
  - `t=24.00s · seam-07`: pico luminoso da Cena 04 atrasado em relação ao corte → antecipado para `8.78s` culminando em `24.00s`.
  - `t=24.30s · scene-05`: início com pouca densidade visual → módulo 1 ancorado desde `t=0`, módulo 2 em `0.05s`, escala ampliada `1.3x` e push-in final antecipado para `5.95s`.
  - `t=30.75–37.55s · scene-06`: pré-enquadrada a silhueta em rack-focus desde `0s` e ajustado match-cut de escala (`1.44x`) na saída para o giroscópio da Cena 07.
- **Passagem 2 (`out/review-pass-2/`):**
  - `t=42.25s · scene-07`: leve proximidade entre a base do toro 3D e o topo da Tríade SE7EN → `rig.position.y` elevado para `1.62` e Tríade posicionada em `y=1126..1218` (dentro de `y <= 1248`), garantindo respiro arquitetônico limpo.

## Medições & Limitações
- `hyperframes check --json`: `0` erros e `0` avisos (`lint`, `layout`, `contrast`, `craft`, `audio` 100% aprovados).
- **Áudio:** medido objetivamente (sem alto-falante físico na VM headless) via `ffprobe`, `ffmpeg -af volumedetect` e `hyperframes audio` com `voiceover.wav` original intacto em `data-volume="0.90"`.

## Verificação Final do MP4 Renderizado

- **Arquivo:** `out/se7en-jornada-cuidado-pro.mp4` (`26.353.196 bytes` / `25,1 MB`)
- **Stream de vídeo (`ffprobe`):** `h264 (High)`, `1080x1920` (`9:16`), `yuv420p` (`bt709`), `30/1 fps`, `1418 quadros`, `47.266667s`, `4261 kb/s`
- **Stream de áudio (`ffprobe`):** `aac (LC)`, `48000 Hz`, `stereo`, `191 kb/s`, `47.266000s`
- **Dinâmica e clipping (`volumedetect` + `hyperframes audio`):** `mean_volume: -19.1 dB`, `max_volume: -1.3 dB`, `lufsIntegrated: -16`, `lufsShortTermMax: -13.5`, `samplePeakDb: -1.3`, `truePeakDb: -1.3`, `clipping.count: 0`, `warnings: []`
- **Inspeção visual pós-render:** Folha de contato extraída diretamente do `.mp4` (`v2_final_sheet.jpg`, `fps=0.45`) revisada em todos os estágios (cenas 01 a 07) com separação limpa da Tríade SE7EN, contraste nítido e sem artefatos.
