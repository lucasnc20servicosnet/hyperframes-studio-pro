# Editorial Viewfinder HUD (`editorial-viewfinder-hud`)

- **Categoria:** `composicao-digital`
- **Tags:** `viewfinder`, `hud`, `timecode`, `brackets`, `rec`, `overlay`, `minimal`
- **Status / Versão:** `experimental` — `v0.1.0`

## Descrição

Moldura viewfinder editorial minimalista com cantoneiras L finas, indicador REC pulsante e timecode tabular HH:MM:SS:FF sincronizado à timeline.

## Parâmetros Personalizáveis

- `--hud-ink` (`color`, padrão: `#475554`): Cor do texto REC e do timecode tabular
- `--hud-bracket` (`color`, padrão: `rgba(71, 85, 84, 0.55)`): Cor das cantoneiras L nos quatro cantos
- `--rec-dot-color` (`color`, padrão: `#1a3534`): Cor do ponto pulsante indicador de gravação
- `--hud-font-size` (`string`, padrão: `28px`): Tamanho tipográfico do HUD (piso 28px; reduzível para uso discreto)
- `recLabel` (`data-var-text`, padrão: `REC`): Rótulo superior esquerdo
- `startOffsetSeconds` (`number`, padrão: `10`): Offset inicial do contador de timecode em segundos
- `fps` (`number`, padrão: `30`): Base de quadros para o campo FF do timecode

## Dependências

- `hyperframes` (`>=0.10.23`)
- `gsap` (`3.15.0`)

## Como Implementar no HyperFrames

1. Copie `categories/composicao-digital/editorial-viewfinder-hud/src/editorial-viewfinder-hud.html` para `compositions/editorial-viewfinder-hud.html` no seu projeto HyperFrames.
2. Garanta o carregamento de `gsap.min.js` em `assets/vendor/gsap/gsap.min.js`.
3. Monte a sub-composição na timeline principal (ex.: `data-composition-src="compositions/editorial-viewfinder-hud.html"`).
4. Ajuste tokens CSS no `#root` e `data-variable-values` / `data-var-text` conforme a identidade do cliente.

Consulte [`example.html`](./example.html) e [`demo/preview.png`](./demo/preview.png) (capturada em `1.5s`).

## Origem, Licença e Limitações

- **Origem:** Engenharia reversa de estudo audiovisual (referência Instagram DfhqrG1sd4M, 00:07.77–00:14.35 e 00:19.85–00:30.56).
- **Licença e Direitos:** Autoral HyperFrames Studio Pro; técnica extraída e parametrizada com código e vetores neutros livres de marcas, rostos ou mídias protegidas.

### Limitações Conhecidas

- Padrão calibrado para fundo claro (#f6f7f6); para fundos escuros, sobrescrever --hud-ink e --hud-bracket.
