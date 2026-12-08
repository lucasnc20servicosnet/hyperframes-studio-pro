# Orbital WebGL2 Sculpture (`orbital-webgl-sculpture`)

- **Categoria:** `motion-design-3d`
- **Tags:** `threejs`, `webgl2`, `3d`, `wireframe`, `swiftshader`, `hf-seek`
- **Status / Versão:** `experimental` — `v0.1.0`

## Descrição

Escultura 3D metálica com wireframe e anéis orbitais em Three.js/WebGL2 controlada por hf-seek e buildReady.

## Parâmetros Personalizáveis

- `label` (`data-var-text`, padrão: `THREE.JS WEBGL2 // HF-SEEK 3D`): Legenda técnica exibida na base do palco 3D
- `camera.fov` (`number`, padrão: `40`): Campo de visão vertical da câmera perspectiva em graus
- `coreColor` (`hex-number`, padrão: `0x0ea5e9`): Cor metálica do icosaedro central no Three.js
- `ringAColor` (`hex-number`, padrão: `0xf59e0b`): Cor do anel orbital interno
- `ringBColor` (`hex-number`, padrão: `0x38bdf8`): Cor do anel orbital externo

## Dependências

- `hyperframes` (`>=0.10.23`)
- `three` (`0.187.0`)

## Como Implementar no HyperFrames

1. Copie `categories/motion-design-3d/orbital-webgl-sculpture/src/orbital-webgl-sculpture.html` para `compositions/orbital-webgl-sculpture.html` no seu projeto HyperFrames.
2. Garanta o carregamento das dependências listadas acima em `assets/vendor/` (se aplicável).
3. Monte a sub-composição na timeline principal:

```html
<div
  class="clip"
  data-track-kind="graphics"
  data-composition-id="orbital-webgl-sculpture"
  data-composition-src="compositions/orbital-webgl-sculpture.html"
  data-start="0"
  data-duration="3.6"
></div>
```

4. Consulte [`example.html`](./example.html) para o exemplo completo de montagem e [`demo/preview.png`](./demo/preview.png) para referência visual (capturada em `1.8s`).

## Origem, Licença e Limitações

- **Origem:** Extraído e generalizado do projeto interno studio-showcase (Cena 2 — escultura orbital WebGL2)
- **Licença e Direitos:** Autoral HyperFrames Studio Pro com Three.js (MIT License); zero mídias externas.

### Limitações Conhecidas

- Em VMs headless sem GPU física, utiliza ANGLE SwiftShader (Vulkan software) com aviso esperado sobre KHR_parallel_shader_compile; WebGPU não é utilizado.
- Parâmetros geométricos e cores dos materiais PBR estão definidos em JS dentro de src/ para evitar recompilação contínua por frame.
