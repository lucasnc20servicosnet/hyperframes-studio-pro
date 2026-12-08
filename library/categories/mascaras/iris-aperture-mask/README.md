# Iris Aperture SVG Mask (`iris-aperture-mask`)

- **Categoria:** `mascaras`
- **Tags:** `svg-mask`, `aperture`, `hud`, `video-reveal`, `hud-rings`
- **Status / Versão:** `experimental` — `v0.1.0`

## Descrição

Máscara radial SVG animada com anéis concêntricos de telemetria para revelar vídeo ou composição subjacente.

## Parâmetros Personalizáveis

- `--mask-bg` (`color`, padrão: `rgba(5, 9, 18, 0.84)`): Cor de recorte ao redor da íris
- `--ring-primary` (`color`, padrão: `#38bdf8`): Cor do anel tracejado interno e da borda do rótulo
- `--ring-secondary` (`color`, padrão: `#f59e0b`): Cor do anel externo de telemetria
- `--badge-fg` (`color`, padrão: `#f8fafc`): Cor do texto do rótulo inferior
- `label` (`data-var-text`, padrão: `SVG APERTURE MASK // REVEAL`): Rótulo inferior de identificação

## Dependências

- `hyperframes` (`>=0.10.23`)
- `gsap` (`3.15.0`)

## Como Implementar no HyperFrames

1. Copie `categories/mascaras/iris-aperture-mask/src/iris-aperture-mask.html` para `compositions/iris-aperture-mask.html` no seu projeto HyperFrames.
2. Garanta o carregamento das dependências listadas acima em `assets/vendor/` (se aplicável).
3. Monte a sub-composição na timeline principal:

```html
<div
  class="clip"
  data-track-kind="graphics"
  data-composition-id="iris-aperture-mask"
  data-composition-src="compositions/iris-aperture-mask.html"
  data-start="0"
  data-duration="3.6"
></div>
```

4. Consulte [`example.html`](./example.html) para o exemplo completo de montagem e [`demo/preview.png`](./demo/preview.png) para referência visual (capturada em `1.8s`).

## Origem, Licença e Limitações

- **Origem:** Extraído e generalizado do projeto interno studio-showcase (Cena 2 — revelação por abertura radial)
- **Licença e Direitos:** Autoral HyperFrames Studio Pro; SVG vetorial nativo livre para uso comercial em produções próprias e de clientes.

### Limitações Conhecidas

- Centro da abertura calibrado em (960, 490) para 1920x1080; ajustar cx/cy e svgOrigin em formatos 9:16.
