# Kinetic Lockup Wipe (`kinetic-lockup-wipe`)

- **Categoria:** `tipografia-cinetica`
- **Tags:** `kinetic-type`, `mask`, `title`, `lockup`, `outro`
- **Status / Versão:** `experimental` — `v0.1.0`

## Descrição

Título cinético parametrizado com revelação clip-path, overshoot controlado e micro-deriva contínua.

## Parâmetros Personalizáveis

- `--bg` (`color`, padrão: `transparent`): Cor de fundo da composição
- `--surface` (`color`, padrão: `rgba(15, 23, 42, 0.92)`): Superfície translúcida do card e da pílula
- `--fg` (`color`, padrão: `#f8fafc`): Cor do título principal
- `--muted` (`color`, padrão: `#cbd5e1`): Cor do subtítulo
- `--accent` (`color`, padrão: `#38bdf8`): Cor da borda e do kicker
- `kicker` (`data-var-text`, padrão: `CAPÍTULO 01 // DESTAQUE`): Rótulo superior em pílula
- `headline` (`data-var-text`, padrão: `TÍTULO CINÉTICO`): Manchete principal em Archivo Black
- `subline` (`data-var-text`, padrão: `Subtítulo parametrizado para composição modular`): Linha de apoio abaixo do título

## Dependências

- `hyperframes` (`>=0.10.23`)
- `gsap` (`3.15.0`)

## Como Implementar no HyperFrames

1. Copie `categories/tipografia-cinetica/kinetic-lockup-wipe/src/kinetic-lockup-wipe.html` para `compositions/kinetic-lockup-wipe.html` no seu projeto HyperFrames.
2. Garanta o carregamento das dependências listadas acima em `assets/vendor/` (se aplicável).
3. Monte a sub-composição na timeline principal:

```html
<div
  class="clip"
  data-track-kind="graphics"
  data-composition-id="kinetic-lockup-wipe"
  data-composition-src="compositions/kinetic-lockup-wipe.html"
  data-start="0"
  data-duration="3.0"
></div>
```

4. Consulte [`example.html`](./example.html) para o exemplo completo de montagem e [`demo/preview.png`](./demo/preview.png) para referência visual (capturada em `1.5s`).

## Origem, Licença e Limitações

- **Origem:** Extraído e generalizado do projeto interno studio-showcase (Cena 3 — fechamento editorial)
- **Licença e Direitos:** Autoral HyperFrames Studio Pro; livre para uso comercial em produções próprias e de clientes, sem ativos de terceiros.

### Limitações Conhecidas

- Requer fontes embarcadas (Archivo Black, Outfit, JetBrains Mono) ou fonte carregada no root.
- Duração padrão fixa de 3.0s; alterar data-duration exige recalibrar keyframes na timeline.
