# Guia de Instalação e Manutenção — HyperFrames Studio Pro

Este documento descreve como o ambiente remoto do Antigravity foi configurado, como cada camada é reproduzida automaticamente pelo mecanismo oficial `/env-setup` e como validar todo o pipeline audiovisual localmente sem depender de serviços pagos ou de softwares Adobe.

## 1. Arquitetura Reproduzível (`/env-setup`)

O Antigravity Remote Agents inicia cada nova conversa em uma VM Linux Ubuntu 24.04 limpa a partir do repositório Git vinculado:

1. **Setup de Repositório ([`.agents/environment.json`](../.agents/environment.json)):**
   Executa automaticamente `bash scripts/setup-studio.sh` na raiz do repositório clonado.
2. **Setup de Projeto (`/home/antigravity/env-setup.sh`):**
   Garante o `PATH` em shells não-interativos (removendo a guarda `case $- in` do `~/.bashrc`) e executa de forma idempotente o bootstrap do repositório.
3. **Skills de Repositório ([`.agents/skills/`](../.agents/skills)):**
   Contém cópias reais (sem symlinks externos) de todas as **9 skills oficiais** publicadas por `heygen-com/hyperframes` para Antigravity, carregadas automaticamente em cada sessão remota.

## 2. Etapas Executadas por `scripts/setup-studio.sh`

1. **Node.js `>= 22.19.0` e npm:**
   - Valida Node `v22.23.5` (requisito mínimo do HyperFrames CLI `0.10.23`: `>= 22.19.0`).
   - Configura `npm config set allow-scripts=esbuild,sharp --location=user` (necessário no npm 12+ para permitir a instalação do binário nativo do `esbuild` usado pelo compilador do HyperFrames).
2. **Dependências de Sistema (Chromium, Mesa/Vulkan, Fontes, Áudio):**
   - Instala de modo não-interativo (`DEBIAN_FRONTEND=noninteractive`) as bibliotecas compartilhadas exigidas pelo Chrome Headless Shell (`libgbm1`, `libnss3`, `libatk-bridge2.0-0`, `libdrm2`, `libxcomposite1`, `libxdamage1`, `libxrandr2`, `libcups2`, `libasound2t64`, `libpangocairo-1.0-0`, `libxshmfence1`, `libgtk-3-0`), driver software GL/Vulkan (`libegl1`, `libgl1`, `libgl1-mesa-dri`, `libvulkan1`, `mesa-vulkan-drivers`, `mesa-utils`), `libsndfile1` e pacotes de fontes (`fonts-liberation`, `fonts-noto-core`, `fonts-noto-extra`, `fonts-noto-ui-core`, `fonts-noto-cjk`, `fonts-noto-color-emoji`, `fonts-freefont-ttf`, `fonts-dejavu-core`).
3. **FFmpeg & FFprobe `8.0.1` (Build Testado Oficialmente):**
   - Instala o build estático `ffmpeg-n8.0.1-66-g27b8d1a017-linux64-gpl-8.0` (`BtbN/FFmpeg-Builds`) em `/usr/local/bin/ffmpeg` e `/usr/local/bin/ffprobe` com validação SHA-256 (`26d2ecd0cefba99f9d1ea92252a3a4f743a58df4c1c3cf9f8bbaaa40b1fca5b0`), garantindo compatibilidade exata de medição de loudness e encoding com o HyperFrames.
4. **HyperFrames CLI & Chrome Headless Shell:**
   - Instala globalmente `hyperframes@0.10.23` e `sharp@0.35.6`.
   - Executa `hyperframes browser ensure` para baixar o `chrome-headless-shell` `158.0.8127.88` em `~/.cache/hyperframes/chrome/` e valida todas as bibliotecas dinâmicas via `ldd`.
5. **Dependências Python (Áudio, TTS e Mídia Local):**
   - Instala `kokoro-onnx==0.6.1`, `soundfile==0.14.0`, `numpy==2.5.5`, `scipy==1.18.1` para síntese local de voz (Kokoro TTS) e processamento/geração procedural de áudio/vídeo.
   - Instala `torch==2.15.0+cpu` (wheel exclusivo CPU para evitar download de ~3 GB de bibliotecas CUDA em VM sem GPU) e `transformers==5.27.0` para compatibilidade local com MusicGen.
6. **Bibliotecas de Animação e Motion Design Pinadas (`package.json`):**
   - Executa `npm ci` e copia os bundles browser para `projects/studio-showcase/assets/vendor/` via [`scripts/sync-vendor-libs.sh`](../scripts/sync-vendor-libs.sh):
     - `gsap` `3.15.0` (`gsap.min.js`, `CustomEase.min.js`, `MotionPathPlugin.min.js`)
     - `three` `0.187.0` (`three.module.js`, `three.core.js`)
     - `animejs` `4.5.0` (`anime.umd.min.js`, `anime.esm.min.js`)
     - `lottie-web` `5.13.0` (`lottie.min.js`)
     - `@lottiefiles/dotlottie-web` `0.83.2` (`index.js`, `dotlottie-player.wasm`)
     - `d3` `7.9.0` (`d3.min.js`)
     - `sharp` `0.35.6`

## 3. Instalação / Atualização das 9 Skills Oficiais

As 9 skills foram instaladas em [`.agents/skills/`](../.agents/skills) com cópia integral dos arquivos (sem symlinks):

```bash
npx --yes skills add heygen-com/hyperframes --skill '*' --agent antigravity --copy -y
```

Verificação de integridade e hashes contra a release `v0.10.23`:

```bash
hyperframes skills check --json
```

## 4. Verificação End-to-End

```bash
npm run doctor            # Verifica Node, FFmpeg 8.0.1, FFprobe, Chrome, Kokoro, MusicGen e /dev/shm
npm run skills:check      # Confirma as 9 skills em .agents/skills (current: 9, outdated: 0, missing: 0)
npm run verify:libs       # Executa teste real no chrome-headless-shell (GSAP, Three.js, WebGL2, SVG, D3, Lottie, dotLottie, Anime v4, WAAPI, WebGPU)
npm run showcase:check    # Executa lint + check (layout, contraste, runtime, craft, áudio)
npm run showcase:snapshot # Renderiza PNGs de inspeção quadro a quadro
npm run showcase:render   # Renderiza projects/studio-showcase/out/studio-showcase.mp4
```

## 5. Limitações do Ambiente Remoto

- **Ausência de GPU física (`/dev/dri` inexistente):** O renderizador usa SwiftShader (Vulkan por software) para WebGL1/WebGL2 (`ANGLE / SwiftShader`) e o HyperFrames alterna de `BeginFrame` para `screenshot capture` (~1m 57s para 300 frames 1080p com 3D + vídeo + SVG + Lottie).
- **WebGPU indisponível:** `navigator.gpu` não está disponível no `chrome-headless-shell` sobre SwiftShader; utilize `THREE.WebGLRenderer` (WebGL2).
- **Recursos de CPU/RAM (2 vCPUs / 7,8 GiB RAM):** Cenas 3D com path-tracing (`path-tracing.md`) ou geração de música local via MusicGen em CPU são lentas; recomenda-se validar sempre com `snapshot` antes de renders finais em 1080p/4K.
- **Sem saída de áudio física:** Toda validação sonora deve ser feita via `ffprobe`, `ffmpeg -af volumedetect` e `hyperframes audio`.
- **Transcrição local (`whisper-cpp`):** Ferramentas de compilação (`git`, `cmake`, `g++`) estão presentes; o binário/modelo do `whisper-cpp` ou `parakeet` é baixado/compilado sob demanda apenas na primeira execução de `hyperframes transcribe` ou `hyperframes models install parakeet`.
