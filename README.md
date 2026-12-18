# HyperFrames Studio Pro

Estúdio audiovisual profissional configurado para **Google Antigravity Remote Agents**, baseado exclusivamente no [**HyperFrames**](https://github.com/heygen-com/hyperframes) (HTML/CSS/JS determinístico renderizado quadro a quadro para MP4).

## O que está configurado

- **Setup Reproduzível (`/env-setup`):** [`.agents/environment.json`](.agents/environment.json) + [`scripts/setup-studio.sh`](scripts/setup-studio.sh) (e `/home/antigravity/env-setup.sh`) restauram todas as dependências de sistema, FFmpeg `8.0.1`, Chrome Headless Shell, Python e pacotes npm de forma idempotente em qualquer nova sessão remota.
- **Skill Global Pessoal (`hyperframes-studio-pro`):** Direção criativa, direção de arte, edição sênior, motion 2D/3D, color grading, sound design e engenharia reversa empacotados em [`skills/hyperframes-studio-pro/`](skills/hyperframes-studio-pro) e [`dist/hyperframes-studio-pro.zip`](dist/hyperframes-studio-pro.zip) (compatível com **Customizations > Skills**; veja [`docs/SKILL-INSTALLATION.md`](docs/SKILL-INSTALLATION.md)).
- **Skill de Estilo Editorial (`estilo-hugouss`):** Preset completo baseado nos 9 componentes aprovados da referência `DfhqrG1sd4M` com gerador automático (`scaffold-hugouss.mjs`) para `3:2`, `16:9` e `9:16`, empacotado em [`skills/estilo-hugouss/`](skills/estilo-hugouss) e [`dist/estilo-hugouss.zip`](dist/estilo-hugouss.zip).
- **Biblioteca Criativa Permanente ([`library/`](library)):** Acervo modular em 18 categorias oficiais indexado em [`library/CATALOG.json`](library/CATALOG.json), com 3 estados (`experimental`, `validado`, `aprovado`), busca automática, prevenção de duplicidades, versionamento SemVer e guia de conexão para novos projetos em [`docs/CREATIVE-LIBRARY.md`](docs/CREATIVE-LIBRARY.md).
- **9 Skills Oficiais no Repositório ([`.agents/skills/`](.agents/skills)):**
  - **Core (6):** `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `reverse-any-video`, `style-sampling`
  - **On-demand (3):** `figma`, `remotion-to-hyperframes`, `slideshow`
- **Bibliotecas Verificadas em Navegador Real:** GSAP `3.15.0`, Three.js `0.187.0` (WebGL2 via SwiftShader), SVG + `<mask>`/`stroke-dashoffset`, D3 `7.9.0`, Lottie (`lottie-web` `5.13.0` e `@lottiefiles/dotlottie-web` `0.83.2` WASM), Anime.js `4.5.0` e WAAPI.
- **Projeto Audiovisual de Teste ([`projects/studio-showcase/`](projects/studio-showcase)):** Composição 1920×1080 @ 30fps (10s) integrando vídeo MP4 B-roll, trilha sonora estéreo + SFX, tipografia cinética (`Archivo Black`, `Outfit`, `JetBrains Mono`), máscaras CSS `clip-path` e SVG `<mask>`, animação vetorial (SVG, D3, Lottie, Anime.js v4) e cena 3D Three.js/WebGL2 + partículas em Canvas.

## Versões Verificadas

| Componente | Versão / Detalhe | Origem |
| --- | --- | --- |
| Node.js | `v22.23.5` | `/opt/nvm/current/bin/node` |
| npm | `12.2.2` (`allow-scripts=esbuild,sharp`) | `/opt/nvm/current/bin/npm` |
| Python | `3.12.16` | `/opt/pyenv/shims/python3` |
| HyperFrames CLI | `0.10.23` | `npm install -g hyperframes@0.10.23` |
| FFmpeg / FFprobe | `n8.0.1-66-g27b8d1a017` (`tested build`) | BtbN static SHA-256 verified |
| Chrome Headless Shell | `158.0.8127.88` | `hyperframes browser ensure` |
| GSAP | `3.15.0` | `package.json` + `assets/vendor/gsap` |
| Three.js | `0.187.0` | `package.json` + `assets/vendor/three` |
| Anime.js | `4.5.0` | `package.json` + `assets/vendor/animejs` |
| Lottie (`lottie-web`) | `5.13.0` | `package.json` + `assets/vendor/lottie-web` |
| dotLottie (`@lottiefiles/dotlottie-web`) | `0.83.2` | `package.json` + `assets/vendor/dotlottie-web` |
| D3 / Sharp | `7.9.0` / `0.35.6` | `package.json` |
| Python Media/TTS | `kokoro-onnx 0.6.1`, `soundfile 0.14.0`, `numpy 2.5.5`, `scipy 1.18.1`, `torch 2.15.0+cpu`, `transformers 5.27.0` | `pip3` |

Registro completo em máquina: [`docs/VERSIONS.json`](docs/VERSIONS.json).
Documentação detalhada de instalação e limitações: [`docs/INSTALL.md`](docs/INSTALL.md).

## Como Usar

```bash
npm run doctor            # Diagnóstico do ambiente HyperFrames
npm run skills:check      # Valida integridade das 9 skills oficiais
npm run verify:libs       # Testa todas as bibliotecas gráficas no Chrome Headless Shell
npm run showcase:check    # Executa lint + check completo no projeto de teste
npm run showcase:snapshot # Gera snapshots PNG por timestamp
npm run showcase:render   # Renderiza MP4 em projects/studio-showcase/out/studio-showcase.mp4
npm run lib:search -- --query "wipe" --json   # Busca componentes na biblioteca criativa
npm run lib:validate      # Valida estrutura, privacidade e testes HyperFrames da biblioteca
npm run lib:dedupe        # Verifica duplicidades no catálogo
```

## Política de Privacidade, Custos e Ferramentas

- **Exclusivo HyperFrames:** Nenhum uso de Adobe Premiere Pro ou After Effects.
- **Zero Custos Externos:** Nenhuma API paga ou crédito externo (HeyGen Pro/cloud) é consumido; todos os ativos de teste são gerados localmente em Python/FFmpeg.
- **Limitações do Ambiente Remoto:** Sem GPU física (WebGL2 usa SwiftShader Vulkan; WebGPU indisponível), 2 vCPUs / 7,8 GiB RAM, sem áudio físico e captura via screenshot fallback (~1m58s para 10s @ 1080p).
