# Diagonal Clip Transition (`diagonal-clip-transition`)

- **Categoria:** `transicoes`
- **Tags:** `transition`, `wipe`, `clip-path`, `diagonal`, `sweep`
- **Status / Versão:** `validado` — `v0.2.0`

## Descrição

Transição geométrica diagonal com varredura luminosa parametrizada em CSS `clip-path` e GSAP (`17.745°` calibrado para `1920×1080`).

## Parâmetros Personalizáveis

- `--panel-bg` (`color`, padrão: `#0b1326`): Cor primária do painel revelado
- `--panel-bg-2` (`color`, padrão: `#162241`): Cor secundária do gradiente do painel
- `--accent` (`color`, padrão: `#38bdf8`): Cor principal da lâmina luminosa
- `--accent-secondary` (`color`, padrão: `#818cf8`): Cor secundária do feixe luminoso
- `--grid-opacity` (`number`, padrão: `0.22`): Opacidade da malha geométrica de fundo

## Dependências

- `hyperframes` (`>=0.10.23`)
- `gsap` (`3.15.0`)

## Como Implementar no HyperFrames

1. Copie `categories/transicoes/diagonal-clip-transition/src/diagonal-clip-transition.html` para `compositions/diagonal-clip-transition.html` no seu projeto HyperFrames.
2. Garanta o carregamento do GSAP em `assets/vendor/gsap/gsap.min.js`.
3. Monte a sub-composição no ponto de corte da timeline principal:

```html
<div
  class="clip"
  data-track-kind="graphics"
  data-composition-id="diagonal-clip-transition"
  data-composition-src="compositions/diagonal-clip-transition.html"
  data-start="0"
  data-duration="1.2"
></div>
```

4. Consulte [`example.html`](./example.html) para o exemplo completo de montagem e [`demo/preview.png`](./demo/preview.png) para referência visual (capturada em `0.56s`).

## Origem, Licença e Limitações

- **Origem:** Autoral HyperFrames Studio Pro — transição cinematográfica em recorte diagonal com lâmina luminosa
- **Licença e Direitos:** Autoral HyperFrames Studio Pro em CSS `clip-path` + GSAP; livre para produções próprias e comerciais.

### Limitações Conhecidas

- Ângulo da lâmina luminosa (`17.745deg`) calibrado para proporção `16:9` (`1920x1080`); recalibrar ângulo em proporções verticais.
