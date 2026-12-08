# Editorial Serif Directional Blur Reveal (`editorial-serif-blur-reveal`)

- **Categoria:** `tipografia-cinetica`
- **Tags:** `serif`, `editorial-type`, `directional-blur`, `svg-filter`, `word-mask`, `italic-accent`
- **Status / Versão:** `experimental` — `v0.1.0`

## Descrição

Manchete tipográfica mista (serifa bold + itálico de destaque + sublinha) com revelação por palavra mascarada e motion blur direcional vertical via SVG feGaussianBlur.

## Parâmetros Personalizáveis

- `--bg` (`color`, padrão: `transparent`): Fundo da composição
- `--ink` (`color`, padrão: `#191718`): Cor da parte romana da manchete
- `--accent` (`color`, padrão: `#1a3534`): Cor do destaque itálico da manchete
- `--muted` (`color`, padrão: `#4a5756`): Cor da linha de apoio itálica
- `--headline-size` (`string`, padrão: `96px`): Tamanho da manchete principal
- `--subline-size` (`string`, padrão: `46px`): Tamanho da sublinha
- `headlineLead` (`data-var-text`, padrão: `Uma parte de`): Trecho inicial em serifa bold romana
- `headlineAccent` (`string`, padrão: `você`): Trecho final em serifa itálica destacada
- `subline` (`data-var-text`, padrão: `torceu para ser verdade.`): Linha secundária com entrada mascarada atrasada
- `align` (`enum`, padrão: `left`): Alinhamento horizontal (left ou center)
- `blurPeak` (`number`, padrão: `18`): Intensidade máxima de desfoque vertical SVG na entrada (px)

## Dependências

- `hyperframes` (`>=0.10.23`)
- `gsap` (`3.15.0`)

## Como Implementar no HyperFrames

1. Copie `categories/tipografia-cinetica/editorial-serif-blur-reveal/src/editorial-serif-blur-reveal.html` para `compositions/editorial-serif-blur-reveal.html` no seu projeto HyperFrames.
2. Garanta o carregamento de `gsap.min.js` em `assets/vendor/gsap/gsap.min.js`.
3. Monte a sub-composição na timeline principal (ex.: `data-composition-src="compositions/editorial-serif-blur-reveal.html"`).
4. Ajuste tokens CSS no `#root` e `data-variable-values` / `data-var-text` conforme a identidade do cliente.

Consulte [`example.html`](./example.html) e [`demo/preview.png`](./demo/preview.png) (capturada em `1.8s`).

## Origem, Licença e Limitações

- **Origem:** Engenharia reversa de estudo audiovisual (referência Instagram DfhqrG1sd4M, títulos editoriais em 00:07.8, 00:11.5, 00:19.9 e 00:25.5).
- **Licença e Direitos:** Autoral HyperFrames Studio Pro; técnica extraída e parametrizada com código e vetores neutros livres de marcas, rostos ou mídias protegidas.

### Limitações Conhecidas

- Usa Playfair Display / EB Garamond embarcadas; fontes alternativas exigem @font-face em assets/fonts/.
- Duração padrão de 3.6s; cada palavra cria um filtro SVG <feGaussianBlur> dedicado na inicialização.
