# Protruding Wedge Donut Callout (`protruding-donut-callout`)

- **Categoria:** `infograficos`
- **Tags:** `donut`, `protruding-slice`, `callout-line`, `editorial-data`, `sparkles`, `chart`
- **Status / Versão:** `experimental` — `v0.1.0`

## Descrição

Gráfico donut editorial em SVG com fatia principal em raio expandido e sombra projetada, contador circular interno, arco tracejado curvo com rótulo e partículas 4-pontas.

## Parâmetros Personalizáveis

- `--bg` (`color`, padrão: `transparent`): Fundo da composição
- `--ring-bg` (`color`, padrão: `#efedeb`): Preenchimento do anel base
- `--ring-stroke` (`color`, padrão: `#191718`): Contorno do anel e do aro central
- `--slice-color` (`color`, padrão: `#1a3534`): Cor da fatia saliente de raio expandido
- `--accent` (`color`, padrão: `#1a3534`): Cor do rótulo do callout e partículas 4-pontas
- `percentage` (`number`, padrão: `35`): Porcentagem alvo da fatia saliente (5–95)
- `unit` (`string`, padrão: `%`): Sufixo exibido no contador central
- `calloutLabel` (`data-var-text`, padrão: `destaque`): Rótulo em serifa itálica conectado pela linha tracejada

## Dependências

- `hyperframes` (`>=0.10.23`)
- `gsap` (`3.15.0`)

## Como Implementar no HyperFrames

1. Copie `categories/infograficos/protruding-donut-callout/src/protruding-donut-callout.html` para `compositions/protruding-donut-callout.html` no seu projeto HyperFrames.
2. Garanta o carregamento de `gsap.min.js` em `assets/vendor/gsap/gsap.min.js`.
3. Monte a sub-composição na timeline principal (ex.: `data-composition-src="compositions/protruding-donut-callout.html"`).
4. Ajuste tokens CSS no `#root` e `data-variable-values` / `data-var-text` conforme a identidade do cliente.

Consulte [`example.html`](./example.html) e [`demo/preview.png`](./demo/preview.png) (capturada em `2.1s`).

## Origem, Licença e Limitações

- **Origem:** Engenharia reversa de estudo audiovisual (referência Instagram DfhqrG1sd4M, gráfico 14%→35% em 00:07.8–00:11.45).
- **Licença e Direitos:** Autoral HyperFrames Studio Pro; técnica extraída e parametrizada com código e vetores neutros livres de marcas, rostos ou mídias protegidas.

### Limitações Conhecidas

- Linha tracejada e rótulo calibrados para fatia entre 15% e 50% a partir das 12h em sentido horário.
