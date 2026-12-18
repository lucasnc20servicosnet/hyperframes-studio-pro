# Editorial Certificate Stamp & CTA (`editorial-certificate-stamp`)

- **Categoria:** `motion-design-2d`
- **Tags:** `certificate`, `stamp-slam`, `signature-draw`, `cursor-click`, `document-card`, `stroke-dashoffset`
- **Status / Versão:** `experimental` — `v0.1.0`

## Descrição

Cartão documental inclinado com entrada com blur direcional, assinatura vetorial por stroke-dashoffset, carimbo circular com overshoot e botão tracejado acionado por cursor.

## Parâmetros Personalizáveis

- `--bg` (`color`, padrão: `transparent`): Fundo da composição
- `--card-bg` (`color`, padrão: `#ffffff`): Superfície do cartão e do carimbo
- `--ink` (`color`, padrão: `#191718`): Cor de bordas, título, assinatura e cursor
- `--accent` (`color`, padrão: `#1a3534`): Cor do subtítulo, selo circular e anel de clique
- `kicker` (`data-var-text`, padrão: `certificado`): Rótulo superior monoespaçado
- `docTitle` (`data-var-text`, padrão: `Registro Oficial`): Título principal do documento
- `docSubtitle` (`data-var-text`, padrão: `protocolo validado`): Subtítulo itálico
- `signLabel` (`data-var-text`, padrão: `assinatura`): Legenda abaixo da assinatura vetorial
- `stampText` (`data-var-text`, padrão: `aprovada`): Texto dentro do carimbo circular
- `ctaText` (`data-var-text`, padrão: `Publicar`): Rótulo do botão tracejado acionado por cursor

## Dependências

- `hyperframes` (`>=0.10.23`)
- `gsap` (`3.15.0`)

## Como Implementar no HyperFrames

1. Copie `categories/motion-design-2d/editorial-certificate-stamp/src/editorial-certificate-stamp.html` para `compositions/editorial-certificate-stamp.html` no seu projeto HyperFrames.
2. Garanta o carregamento de `gsap.min.js` em `assets/vendor/gsap/gsap.min.js`.
3. Monte a sub-composição na timeline principal (ex.: `data-composition-src="compositions/editorial-certificate-stamp.html"`).
4. Ajuste tokens CSS no `#root` e `data-variable-values` / `data-var-text` conforme a identidade do cliente.

Consulte [`example.html`](./example.html) e [`demo/preview.png`](./demo/preview.png) (capturada em `2.72s`).

## Origem, Licença e Limitações

- **Origem:** Engenharia reversa de estudo audiovisual (referência Instagram DfhqrG1sd4M, certificado e carimbo em 00:11.48–00:14.35).
- **Licença e Direitos:** Autoral HyperFrames Studio Pro; técnica extraída e parametrizada com código e vetores neutros livres de marcas, rostos ou mídias protegidas.

### Limitações Conhecidas

- Duração fixa padrão de 3.6s sincronizada entre entrada do cartão, desenho da assinatura, carimbo e clique final.
