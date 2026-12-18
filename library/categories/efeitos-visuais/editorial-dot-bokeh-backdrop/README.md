# Editorial Dot-Matrix & Bokeh Backdrop (`editorial-dot-bokeh-backdrop`)

- **Categoria:** `efeitos-visuais`
- **Tags:** `backdrop`, `bokeh`, `dot-matrix`, `editorial`, `sparkles`, `seeded`, `canvas`
- **Status / Versão:** `experimental` — `v0.1.0`

## Descrição

Fundo editorial em Canvas 2D com papel radial, grade micro dot-matrix, círculos bokeh multi-profundidade determinísticos via mulberry32 e partículas 4-pontas opcionais.

## Parâmetros Personalizáveis

- `--bg-center` (`color`, padrão: `#faf9fa`): Cor central do gradiente radial do papel editorial
- `--bg-edge` (`color`, padrão: `#e9ecec`): Cor periférica da vinheta suave do fundo
- `--dot-color` (`color`, padrão: `rgba(26, 53, 52, 0.14)`): Cor dos pontos da malha micro dot-matrix
- `--bokeh-color` (`color`, padrão: `#1a3534`): Cor base dos orbes bokeh em profundidade
- `--sparkle-color` (`color`, padrão: `#1a3534`): Cor das partículas estrela 4-pontas
- `--drift-speed` (`number`, padrão: `1`): Multiplicador da velocidade de deriva senoidal
- `seed` (`number`, padrão: `4207`): Semente determinística do PRNG mulberry32
- `dotPitch` (`number`, padrão: `34`): Espaçamento em px da grade de pontos
- `bokehCount` (`number`, padrão: `22`): Número de círculos bokeh multi-profundidade
- `sparkleCount` (`number`, padrão: `8`): Quantidade de partículas 4-pontas

## Dependências

- `hyperframes` (`>=0.10.23`)
- `gsap` (`3.15.0`)

## Como Implementar no HyperFrames

1. Copie `categories/efeitos-visuais/editorial-dot-bokeh-backdrop/src/editorial-dot-bokeh-backdrop.html` para `compositions/editorial-dot-bokeh-backdrop.html` no seu projeto HyperFrames.
2. Garanta o carregamento de `gsap.min.js` em `assets/vendor/gsap/gsap.min.js`.
3. Monte a sub-composição na timeline principal (ex.: `data-composition-src="compositions/editorial-dot-bokeh-backdrop.html"`).
4. Ajuste tokens CSS no `#root` e `data-variable-values` / `data-var-text` conforme a identidade do cliente.

Consulte [`example.html`](./example.html) e [`demo/preview.png`](./demo/preview.png) (capturada em `1.5s`).

## Origem, Licença e Limitações

- **Origem:** Engenharia reversa de estudo audiovisual (referência Instagram DfhqrG1sd4M, cenas 00:00–00:05, 00:07–00:14 e 00:19–00:30).
- **Licença e Direitos:** Autoral HyperFrames Studio Pro; técnica extraída e parametrizada com código e vetores neutros livres de marcas, rostos ou mídias protegidas.

### Limitações Conhecidas

- Canvas configurado para 1920x1080; valores acima de 48 orbes aumentam o custo de fill em CPU.
- Em cenários sobrepostos, aplicar como camada inferior (z-index menor) no root.
