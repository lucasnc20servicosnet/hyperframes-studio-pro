# HyperFrames Studio Pro — Antigravity Remote Studio Guide

Este repositório configura um estúdio audiovisual completo em sessões remotas do Google Antigravity, baseado exclusivamente no **HyperFrames**.

## Restrições e Política do Estúdio

- **Exclusivo HyperFrames:** Não utilize Adobe Premiere Pro ou After Effects.
- **Privacidade e Custos:** Não contrate serviços pagos, não consuma créditos externos (HeyGen/API paga) e não envie mídias privadas a terceiros sem autorização explícita do usuário.
- **Validação Real:** Nunca declare sucesso sem executar `hyperframes lint`, `hyperframes check`, `hyperframes snapshot` (inspecionando os quadros) e validar o MP4 renderizado com `ffprobe` / `ffmpeg`.

## Skills Oficiais Instaladas (`.agents/skills/`)

Todas as 9 skills oficiais publicadas do `heygen-com/hyperframes` estão disponíveis no repositório em `.agents/skills/`:

- **Core (6):** `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `reverse-any-video`, `style-sampling`
- **On-demand / General (3):** `figma`, `remotion-to-hyperframes`, `slideshow`

Para executar comandos via launcher oficial das skills:

```bash
node .agents/skills/hyperframes/scripts/plugin-cli.mjs <comando>
```

## Ambiente Reproduzível (`/env-setup`)

- `.agents/environment.json` executa `bash scripts/setup-studio.sh` automaticamente no início de cada sessão remota.
- `scripts/setup-studio.sh` instala e valida de forma idempotente:
  - Node.js 22+ (`>= 22.19.0`) + npm (`allow-scripts` habilitado para `esbuild` e `sharp`)
  - FFmpeg e FFprobe `8.0.1` (`BtbN` build verificado por SHA-256 — build testado pelo HyperFrames)
  - Dependências Linux de renderização, fontes Noto/Liberation/CJK e bibliotecas Mesa/Vulkan
  - CLI global `hyperframes` e `chrome-headless-shell` via `hyperframes browser ensure`
  - Dependências Python para áudio/TTS/mídia local (`kokoro-onnx`, `soundfile`, `numpy`, `scipy`, `torch` CPU, `transformers`)
  - Pacotes npm pinados (`gsap`, `three`, `animejs` v4, `@lottiefiles/dotlottie-web`, `lottie-web`, `d3`, `sharp`) sincronizados para `projects/studio-showcase/assets/vendor/`

## Limitações Conhecidas do Ambiente Remoto

1. **Sem GPU física (`/dev/dri` ausente):** WebGL1/WebGL2 e Three.js funcionam via **ANGLE / SwiftShader (Vulkan software)**, porém com maior latência por quadro em cenas 3D densas ou path-tracing (`path-tracing.md`).
2. **WebGPU indisponível:** `navigator.gpu` / `requestAdapter()` não possui adaptador de hardware neste contêiner headless. Use Three.js com `WebGLRenderer` (raster) em vez de WebGPU.
3. **2 vCPUs / ~7.8 GiB RAM:** Evite geração local pesada via MusicGen em loop interativo; prefira áudio procedural/local leve ou aprovação antes de tarefas longas de inferência em CPU.
4. **Ambiente headless sem placa de som:** Não há reprodução de áudio em alto-falante; valide faixas de áudio com `ffprobe`, `ffmpeg -af volumedetect` e `hyperframes audio`.
5. **VM efêmera entre sessões:** Alterações fora do repositório persistido ou fora de `/env-setup` não sobrevivem a novas conversas. Sempre registre mudanças no repositório GitHub vinculado.

## Comandos Principais

```bash
npm run doctor            # Diagnóstico de dependências do HyperFrames
npm run skills:check      # Verifica integridade das 9 skills em .agents/skills
npm run verify:libs       # Testa GSAP, Three.js, WebGL2, SVG, D3, Lottie, dotLottie, Anime v4 e WAAPI no Chrome
npm run showcase:check    # Executa lint + check completo no projeto de teste
npm run showcase:snapshot # Gera frames PNG para inspeção visual
npm run showcase:render   # Renderiza projects/studio-showcase/out/studio-showcase.mp4
```
