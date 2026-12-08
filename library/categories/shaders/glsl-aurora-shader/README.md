# GLSL Aurora Shader Backdrop (`glsl-aurora-shader`)

- **Categoria:** `shaders`
- **Tags:** `glsl`, `shader`, `webgl2`, `procedural`, `backdrop`, `hf-seek`
- **Status / Versão:** `experimental` — `v0.1.0`

## Descrição

Fragment shader GLSL WebGL2 determinístico gerando ondas aurora volumétricas via u_time em hf-seek.

## Parâmetros Personalizáveis

- `--bg-top` (`color`, padrão: `#040814`): Cor base superior do céu
- `--aurora-primary` (`color`, padrão: `#22d3ee`): Cor ciano dominante das cortinas aurora
- `--aurora-secondary` (`color`, padrão: `#818cf8`): Cor índigo secundária do shader
- `--aurora-accent` (`color`, padrão: `#34d399`): Cor esmeralda da faixa principal
- `--fg` (`color`, padrão: `#f8fafc`): Cor do título do HUD inferior
- `kicker` (`data-var-text`, padrão: `WEBGL2 // GLSL FRAGMENT`): Etiqueta técnica do HUD
- `title` (`data-var-text`, padrão: `AURORA VOLUMÉTRICA`): Título exibido no HUD inferior

## Dependências

- `hyperframes` (`>=0.10.23`)
- `webgl2` (`browser-native`)

## Como Implementar no HyperFrames

1. Copie `categories/shaders/glsl-aurora-shader/src/glsl-aurora-shader.html` para `compositions/glsl-aurora-shader.html` no seu projeto HyperFrames.
2. Garanta o carregamento das dependências listadas acima em `assets/vendor/` (se aplicável).
3. Monte a sub-composição na timeline principal:

```html
<div
  class="clip"
  data-track-kind="graphics"
  data-composition-id="glsl-aurora-shader"
  data-composition-src="compositions/glsl-aurora-shader.html"
  data-start="0"
  data-duration="3.0"
></div>
```

4. Consulte [`example.html`](./example.html) para o exemplo completo de montagem e [`demo/preview.png`](./demo/preview.png) para referência visual (capturada em `1.5s`).

## Origem, Licença e Limitações

- **Origem:** Autoral HyperFrames Studio Pro — estudo experimental de shader GLSL WebGL2 determinístico
- **Licença e Direitos:** Autoral HyperFrames Studio Pro em WebGL2/GLSL nativo; livre para uso interno e comercial.

### Limitações Conhecidas

- Em estágio experimental: buffer interno em 1280x720 escalado via CSS para 1920x1080 visando performance em CPU SwiftShader.
- Exige contexto WebGL2 ativo; não possui fallback Canvas 2D caso WebGL esteja desabilitado.
