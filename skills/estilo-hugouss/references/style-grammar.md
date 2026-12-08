# Gramática Visual e Sonora — Estilo HugoUSS (`DfhqrG1sd4M`)

## 1. Tokens Cromáticos e Superfície

| Token | Valor medido | Função |
| --- | --- | --- |
| `--bg-center` | `#fbfafa` | Centro luminoso de papel matte |
| `--bg-mid` / `--bg-edge` | `#f7f7f7` / `#eff1f1` | Borda suave fria com vinheta sutil `rgba(26, 54, 53, 0.036)` |
| `--ink` | `#181a1a` | Tipografia primária, contornos de `3.5px–4.5px` e assinatura |
| `--accent` | `#1a3635` | Destaque verde-petróleo (fatia, carimbo, células, mercúrio, itálico chave) |
| `--muted` | `#626a69` / `#5b6362` | Rótulos auxiliares e HUD mantendo contraste acessível > `5:1` |
| `--ring-bg` / `--surface-soft` | `#efedec` / `#eae9e8` | Anel inativo, skeleton bars e tiles do grid social |
| `--card-bg` | `#ffffff` | Superfície pura de cartões com sombra difusa `0 24px 60px rgba(26,54,53,0.14)` |

## 2. Sistema Tipográfico Offline (`assets/fonts/`)

Todos os componentes gráficos usam declarações `@font-face` apontando para `assets/fonts/`:

- `"Editorial Serif"` (`Fraunces` normal `600–800` + `Lora` normal `400–500` + `Lora` italic `400–700`): manchetes (~`82px` de altura de maiúscula em 1080p), subtítulos itálicos, números de infográficos e rótulos internos.
- `"Courier Prime"` (`assets/fonts/courier-prime.woff2`): HUD (`● REC` e `HH:MM:SS:FF`) em `22px`.
- `"Inter"` (fonte embutida no HyperFrames): UI mobile (`@usuario`) e legenda limpa do A-roll (`38px`, branca com contorno escuro `-webkit-text-stroke: 5px rgba(14,16,17,0.9)`).

## 3. Curvas de Movimento e Ótica

- **Blur direcional vertical:** entradas de palavra em `editorial-serif-blur-reveal` e entrada de documento em `editorial-certificate-stamp` utilizam SVG `<feGaussianBlur stdDeviation="0 y">` decaindo em `~0.36–0.44s` (`power3.out`), nunca blur CSS isotrópico.
- **Overshoot tátil:** carimbos e pílulas usam impacto `scale: 1.7–1.9 -> 1.0` com `back.out(1.7–2.1)`.
- **Profundidade de lente em 3 planos:** bokeh distante suave no canvas de fundo, partículas desfocadas ao redor dos gráficos e orbes translúcidos frontais passando sobre a tinta serifada.
- **Sem câmera trêmula em A-roll:** enquadramentos de apresentador permanecem travados em tripé, alternando apenas entre composição dividida (`split-talking-head-card`) e quadro cheio com legenda limpa.

## 4. Ritmo, Decupagem e Direção Sonora

- **Pulso de referência:** ~`95 BPM` (`~0.63s`/batida); planos gráficos duram entre `2.8s` e `5.5s` com cortes secos nos limites de transição.
- **Estrutura de intensidade sonora:** trilha instrumental contínua discreta sob locução clara (`~ -14.4 LUFS` integrados na referência), respeitando teto sem clipping (`truePeak <= -0.8 dB`).
- **Pontos de SFX naturais:** swoosh suave na entrada do cartão split, clique seco em `ligar` / `Publicar`, impacto grave contido no carimbo `aprovada` e textura de vento/gelo na queda térmica do termômetro.
