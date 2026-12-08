# Radial Telemetry Dial (`radial-telemetry-dial`)

- **Categoria:** `infograficos`
- **Tags:** `d3`, `arc`, `kpi`, `gauge`, `telemetry`, `vector`
- **Status / Versão:** `experimental` — `v0.1.0`

## Descrição

Medidor circular D3 com arco progressivo animado por GSAP e contador percentual sincronizado.

## Parâmetros Personalizáveis

- `--bg` (`color`, padrão: `transparent`): Cor de fundo da sub-composição
- `--surface` (`color`, padrão: `rgba(9, 14, 28, 0.92)`): Fundo do cartão de telemetria
- `--fg` (`color`, padrão: `#f8fafc`): Cor do título e contador percentual
- `--muted` (`color`, padrão: `#cbd5e1`): Cor da legenda inferior
- `--dial-color` (`color`, padrão: `#38bdf8`): Cor do arco progressivo e kicker
- `--track-color` (`color`, padrão: `rgba(148, 163, 184, 0.24)`): Cor da trilha de fundo do arco
- `kicker` (`data-var-text`, padrão: `KPI // TELEMETRIA`): Rótulo superior do medidor
- `title` (`data-var-text`, padrão: `Eficiência de Render`): Título da métrica
- `caption` (`data-var-text`, padrão: `Progresso determinístico via D3 + GSAP`): Texto explicativo inferior
- `targetRatio` (`number`, padrão: `0.94`): Fraçao final preenchida no arco (0.0 a 1.0)

## Dependências

- `hyperframes` (`>=0.10.23`)
- `gsap` (`3.15.0`)
- `d3` (`7.9.0`)

## Como Implementar no HyperFrames

1. Copie `categories/infograficos/radial-telemetry-dial/src/radial-telemetry-dial.html` para `compositions/radial-telemetry-dial.html` no seu projeto HyperFrames.
2. Garanta o carregamento das dependências listadas acima em `assets/vendor/` (se aplicável).
3. Monte a sub-composição na timeline principal:

```html
<div
  class="clip"
  data-track-kind="graphics"
  data-composition-id="radial-telemetry-dial"
  data-composition-src="compositions/radial-telemetry-dial.html"
  data-start="0"
  data-duration="3.0"
></div>
```

4. Consulte [`example.html`](./example.html) para o exemplo completo de montagem e [`demo/preview.png`](./demo/preview.png) para referência visual (capturada em `2.2s`).

## Origem, Licença e Limitações

- **Origem:** Extraído e generalizado do projeto interno studio-showcase (Cena 2 — card de telemetria D3 + GSAP)
- **Licença e Direitos:** Autoral HyperFrames Studio Pro com D3 v7 (ISC License) e GSAP; livre para produções comerciais.

### Limitações Conhecidas

- Valor alvo targetRatio (0.94) definido no script de inicialização; ajustar constante para alterar a porcentagem final.
