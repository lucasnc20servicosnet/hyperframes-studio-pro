# Editorial Stacked Calendar & Impact Badge (`editorial-calendar-stack`)

- **Categoria:** `motion-design-2d`
- **Tags:** `calendar`, `stacked-cards`, `grid-stagger`, `badge-slam`, `particle-burst`, `editorial-prop`
- **Status / Versão:** `experimental` — `v0.1.0`

## Descrição

Calendário editorial com transição por leque de folhas empilhadas, preenchimento sequencial em cascata da grade de dias, pílula inclinada com overshoot e burst determinístico de quadrados.

## Parâmetros Personalizáveis

- `--bg` (`color`, padrão: `transparent`): Fundo da composição
- `--card-bg` (`color`, padrão: `#ffffff`): Superfície das folhas do calendário
- `--ink` (`color`, padrão: `#191718`): Cor das bordas e títulos do calendário
- `--accent` (`color`, padrão: `#1a3534`): Cor das células preenchidas, pílula e partículas
- `headerTitle` (`data-var-text`, padrão: `Agenda lotada`): Título acima do calendário
- `monthLabel` (`data-var-text`, padrão: `dez`): Nome abreviado do mês
- `yearLabel` (`data-var-text`, padrão: `2028`): Ano exibido à direita
- `badgeText` (`data-var-text`, padrão: `até 2028`): Texto da pílula inclinada inferior
- `seed` (`number`, padrão: `2028`): Semente determinística para o burst de quadrados

## Dependências

- `hyperframes` (`>=0.10.23`)
- `gsap` (`3.15.0`)

## Como Implementar no HyperFrames

1. Copie `categories/motion-design-2d/editorial-calendar-stack/src/editorial-calendar-stack.html` para `compositions/editorial-calendar-stack.html` no seu projeto HyperFrames.
2. Garanta o carregamento de `gsap.min.js` em `assets/vendor/gsap/gsap.min.js`.
3. Monte a sub-composição na timeline principal (ex.: `data-composition-src="compositions/editorial-calendar-stack.html"`).
4. Ajuste tokens CSS no `#root` e `data-variable-values` / `data-var-text` conforme a identidade do cliente.

Consulte [`example.html`](./example.html) e [`demo/preview.png`](./demo/preview.png) (capturada em `2.25s`).

## Origem, Licença e Limitações

- **Origem:** Engenharia reversa de estudo audiovisual (referência Instagram DfhqrG1sd4M, calendário empilhado em 00:02.50–00:05.27).
- **Licença e Direitos:** Autoral HyperFrames Studio Pro; técnica extraída e parametrizada com código e vetores neutros livres de marcas, rostos ou mídias protegidas.

### Limitações Conhecidas

- Grade fixa de 5 linhas por 7 colunas (35 células) para cobertura mensal completa.
