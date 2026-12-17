# Review — SE7EN Ranking Estratégico (`se7en-ranking-3m-pro`)

## Direção Criativa Escolhida

- **Abordagem selecionada:** *O Arquiteto da Escada de Valor* (`STORYLINES.md` Opção A) — linguagem estritamente arquitetônica e cinemática da **SE7EN Gestão**, sem legendas, sem palavras animadas, sem dígitos na tela e utilizando exclusivamente o emblema geométrico **Tríade SE7EN** para representar a marca.
- **Paleta e materiais:** Alternância intencional entre estágios claro-arquitetônicos (`#F1F1EF` off-white + `#D0D0D0` arcos/grade inclinada 3D + marcadores `+`) e estágios noturnos escovados (`#141414` grafite profundo + `#262626` + `#AC9472` dourado champagne fosco + trilho metálico vertical escovado).
- **Áudio:** Locução original integral (`119.701s`, 48 kHz estéreo, velocidade e conteúdo preservados 1:1), com `data-volume="0.87"` aplicado na timeline apenas para manter o pico verdadeiro com margem segura abaixo de `-1.0 dBTP` sem alteração de ritmo ou cortes na fala.

## Passagem 1 (`hyperframes check` + inspeção em `out/review-pass-1/`)

- `hyperframes check projects/se7en-ranking-3m-pro --json`: `ok: true`, `lint: true`, `layout: true`, `craft: { ok: true, warnings: 0 }`, `audio: true`.
- Achados visuais na revisão de quadros (`review-beats-1.jpg`, `review-beats-2.jpg`, `review-phone-1.jpg`, `beat-02-at-2.775s.png`, `beat-22-at-113.151s.png`):
  1. **`scene-01.html`:** O octaedro de coroamento ficava próximo ao topo em `2.775s`; câmera recuada (`baseCamZ = 6.95`, colunas laterais em `±0.88`) para ampliar o respiro superior e destacar o tracking entre o primeiro degrau e o ápice.
  2. **`scene-08.html`:** Entre `62.5s` e `69.5s` o enquadramento em miniatura móvel parecia contido; adicionados arcos concêntricos suaves `#D0D0D0`, eixo diagonal tracejado e escala `1.25x` na cápsula de decisão e nas estações.
  3. **`scene-10.html`:** Reforçadas as luzes de recorte/preenchimento e alternância fosca porcelana/champagne/grafite nos blocos de compressão.
  4. **`scene-11.html`:** Adicionada luz de rebatimento quente inferior e material champagne mais luminoso (`0xc5ab84`), com elevação do conjunto 3D (`rig.position.y = 1.66`) acima da Tríade SE7EN.

## Passagem 2 (`hyperframes check` + `out/review-pass-2/`)

- `hyperframes check projects/se7en-ranking-3m-pro --json`: `ok: true`, `lint: true`, `layout: true`, `craft: { ok: true, warnings: 0 }`, `audio: true`.
- Inspeção visual de `contact-sheet.jpg`, `frame-03-at-113.151s.png` e `frame-04-at-119.5s.png`:
  - `2.775s`: Enquadramento limpo das 5 colunas escalonadas, trilho metálico à esquerda e retículo pontilhado alinhado ao octaedro superior.
  - `69.525s`: Cápsula de decisão e arcos `#D0D0D0` nítidos e equilibrados sobre a grade em perspectiva.
  - `95.875s`: Estrutura brutalista central contrastada pelos blocos de compressão em porcelana/champagne/grafite e trilho de tracking no vértice.
  - `113.151s` e `119.5s`: Selo 3D octaedro + dois toros inclinados claramente separados acima da linha horizontal e da Tríade SE7EN (`y=1126..1218`), com trilho metálico escovado à direita.

## Nota de Áudio e Render Final

- Ambiente headless sem dispositivo físico de áudio: a integridade da trilha será medida objetivamente via `ffprobe`, `ffmpeg -af volumedetect` e `hyperframes audio` sobre o `.mp4` renderizado.
- Métricas finais de render serão registradas nesta seção após a conclusão de `hyperframes render --quality delivery`.

## Verificação Final do MP4 Renderizado

- **Arquivo:** `out/se7en-ranking-3m-pro.mp4` (`50.277.554 bytes` / `47,9 MB`)
- **Stream de vídeo (`ffprobe`):** `h264 (High)`, `1080x1920` (`9:16`), `yuv420p` (`bt709`), `30/1 fps`, `3592 quadros`, `119.733333s`, `3160 kb/s`
- **Stream de áudio (`ffprobe`):** `aac (LC)`, `48000 Hz`, `stereo`, `191 kb/s`, `119.733000s`
- **Dinâmica e clipping (`volumedetect` + `hyperframes audio`):** `mean_volume: -15.9 dB`, `max_volume: -1.1 dB`, `lufsIntegrated: -12.9`, `lufsShortTermMax: -9.2`, `samplePeakDb: -1.1`, `truePeakDb: -1.1`, `clipping.count: 0`, `warnings: []`
- **Inspeção visual pós-render:** Folha de contato `v1_final_sheet.jpg` (`fps=0.25`, `6x5`, 30 quadros extraídos do `.mp4` final) validada cobrindo todas as 11 cenas sem recortes indesejados, sem artefatos de compressão e sem texto/legendas/números.
