# Split-Screen Talking-Head Card & Captions (`split-talking-head-card`)

- **Categoria:** `estilos-editoriais`
- **Tags:** `split-screen`, `talking-head`, `floating-card`, `clean-captions`, `editorial-layout`, `a-roll`
- **Status / Versão:** `experimental` — `v0.1.0`

## Descrição

Arquitetura de tela dividida editorial com sujeito A-roll à esquerda, cartão arredondado flutuante à direita com micro-animações e legenda central limpa de alto contraste.

## Parâmetros Personalizáveis

- `--bg` (`color`, padrão: `#0f171a`): Fundo base da área esquerda A-roll
- `--card-bg` (`color`, padrão: `#ffffff`): Superfície do painel arredondado flutuante
- `--ink` (`color`, padrão: `#191718`): Cor do título e traços do cartão
- `--accent` (`color`, padrão: `#1a3534`): Cor do destaque itálico, sublinhado e selo
- `--caption-color` (`color`, padrão: `#ffffff`): Cor da legenda limpa flutuante
- `cardTitle` (`data-var-text`, padrão: `Gancho Editorial`): Título principal do painel direito
- `cardHighlight` (`data-var-text`, padrão: `em foco`): Destaque itálico com traço brush animado
- `cardBadge` (`data-var-text`, padrão: `MODO SPLIT 16:9`): Selo inferior do cartão
- `captionLine` (`data-var-text`, padrão: `Posicionamento limpo com leitura garantida.`): Legenda flutuante centralizada com contorno escuro

## Dependências

- `hyperframes` (`>=0.10.23`)
- `gsap` (`3.15.0`)

## Como Implementar no HyperFrames

1. Copie `categories/estilos-editoriais/split-talking-head-card/src/split-talking-head-card.html` para `compositions/split-talking-head-card.html` no seu projeto HyperFrames.
2. Garanta o carregamento de `gsap.min.js` em `assets/vendor/gsap/gsap.min.js`.
3. Monte a sub-composição na timeline principal (ex.: `data-composition-src="compositions/split-talking-head-card.html"`).
4. Ajuste tokens CSS no `#root` e `data-variable-values` / `data-var-text` conforme a identidade do cliente.

Consulte [`example.html`](./example.html) e [`demo/preview.png`](./demo/preview.png) (capturada em `1.5s`).

## Origem, Licença e Limitações

- **Origem:** Engenharia reversa de estudo audiovisual (referência Instagram DfhqrG1sd4M, abertura split-screen em 00:00.00–00:05.27).
- **Licença e Direitos:** Autoral HyperFrames Studio Pro; técnica extraída e parametrizada com código e vetores neutros livres de marcas, rostos ou mídias protegidas.

### Limitações Conhecidas

- Inclui silhueta/fundo de demonstração na esquerda; em produção com <video> A-roll real, defina --bg: transparent e oculte #sthc-aroll-stage.
