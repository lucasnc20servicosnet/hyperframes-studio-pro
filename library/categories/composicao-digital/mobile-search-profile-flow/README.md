# Mobile Search-to-Profile Sequence (`mobile-search-profile-flow`)

- **Categoria:** `composicao-digital`
- **Tags:** `mobile-ui`, `search-typing`, `cursor-interaction`, `profile-grid`, `ui-sequence`, `three-state`
- **Status / Versão:** `experimental` — `v0.1.0`

## Descrição

Sequência narrativa UI mobile de três estados determinísticos: botão de ação clicado, barra de busca com digitação caractere a caractere, seleção em dropdown e grade 3x3 animada.

## Parâmetros Personalizáveis

- `--bg` (`color`, padrão: `transparent`): Fundo da composição
- `--device-bg` (`color`, padrão: `#ffffff`): Superfície interna da tela mobile
- `--ink` (`color`, padrão: `#191718`): Cor da moldura, textos principais e contorno do cursor
- `--accent` (`color`, padrão: `#1a3534`): Cor do botão de ação, avatar e anel de clique
- `contactName` (`data-var-text`, padrão: `Dr. Referência`): Nome exibido na tela de chamada/ação inicial
- `actionLabel` (`data-var-text`, padrão: `ligar`): Rótulo abaixo do botão circular
- `searchQuery` (`string`, padrão: `@dr.referencia`): Texto digitado caractere por caractere na barra de busca
- `handleText` (`data-var-text`, padrão: `@dr.referencia`): Arroba do cartão de resultado
- `statusText` (`data-var-text`, padrão: `perfil verificado`): Linha secundária do resultado de perfil

## Dependências

- `hyperframes` (`>=0.10.23`)
- `gsap` (`3.15.0`)

## Como Implementar no HyperFrames

1. Copie `categories/composicao-digital/mobile-search-profile-flow/src/mobile-search-profile-flow.html` para `compositions/mobile-search-profile-flow.html` no seu projeto HyperFrames.
2. Garanta o carregamento de `gsap.min.js` em `assets/vendor/gsap/gsap.min.js`.
3. Monte a sub-composição na timeline principal (ex.: `data-composition-src="compositions/mobile-search-profile-flow.html"`).
4. Ajuste tokens CSS no `#root` e `data-variable-values` / `data-var-text` conforme a identidade do cliente.

Consulte [`example.html`](./example.html) e [`demo/preview.png`](./demo/preview.png) (capturada em `3.65s`).

## Origem, Licença e Limitações

- **Origem:** Engenharia reversa de estudo audiovisual (referência Instagram DfhqrG1sd4M, fluxo telefone-busca-perfil em 00:19.85–00:26.80).
- **Licença e Direitos:** Autoral HyperFrames Studio Pro; técnica extraída e parametrizada com código e vetores neutros livres de marcas, rostos ou mídias protegidas.

### Limitações Conhecidas

- Sequência de 4.8s calibrada para 3 estados sequenciais; textos de busca acima de 20 caracteres podem exceder a pílula.
