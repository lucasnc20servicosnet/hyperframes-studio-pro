# Thermal Drop & Frost Gauge (`thermal-drop-frost-gauge`)

- **Categoria:** `infograficos`
- **Tags:** `thermometer`, `thermal-shift`, `frost`, `cobweb-svg`, `snowflakes`, `gauge`
- **Status / Versão:** `experimental` — `v0.1.0`

## Descrição

Termômetro vetorial animado com queda contínua de coluna, transição cromática quente-para-frio, desenho progressivo de teia SVG e flocos cristalinos determinísticos.

## Parâmetros Personalizáveis

- `--bg` (`color`, padrão: `transparent`): Fundo da composição
- `--hot-color` (`color`, padrão: `#1a3534`): Cor inicial do mercúrio antes da queda térmica
- `--cold-color` (`color`, padrão: `#6b7b7c`): Cor final fria do termômetro após o esfriamento
- `--ink` (`color`, padrão: `#191718`): Cor das bordas e rótulos do termômetro
- `topLabel` (`data-var-text`, padrão: `quente`): Rótulo superior do medidor
- `bottomLabel` (`data-var-text`, padrão: `fria`): Rótulo inferior do medidor
- `statusBadge` (`data-var-text`, padrão: `sem atividade`): Subtítulo dentro do cartão afetado
- `seed` (`number`, padrão: `7711`): Semente determinística dos flocos de gelo vetoriais

## Dependências

- `hyperframes` (`>=0.10.23`)
- `gsap` (`3.15.0`)

## Como Implementar no HyperFrames

1. Copie `categories/infograficos/thermal-drop-frost-gauge/src/thermal-drop-frost-gauge.html` para `compositions/thermal-drop-frost-gauge.html` no seu projeto HyperFrames.
2. Garanta o carregamento de `gsap.min.js` em `assets/vendor/gsap/gsap.min.js`.
3. Monte a sub-composição na timeline principal (ex.: `data-composition-src="compositions/thermal-drop-frost-gauge.html"`).
4. Ajuste tokens CSS no `#root` e `data-variable-values` / `data-var-text` conforme a identidade do cliente.

Consulte [`example.html`](./example.html) e [`demo/preview.png`](./demo/preview.png) (capturada em `2.65s`).

## Origem, Licença e Limitações

- **Origem:** Engenharia reversa de estudo audiovisual (referência Instagram DfhqrG1sd4M, termômetro quente→fria com teia e gelo em 00:26.50–00:30.56).
- **Licença e Direitos:** Autoral HyperFrames Studio Pro; técnica extraída e parametrizada com código e vetores neutros livres de marcas, rostos ou mídias protegidas.

### Limitações Conhecidas

- Flocos geométricos SVG e teia ficam confinados dentro do cartão lateral (#tdfg-card).
