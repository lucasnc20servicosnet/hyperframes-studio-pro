# Controle de Qualidade e Limitações do Ambiente Remoto

## 1. Checklist de Qualidade Audiovisual (Antes de Declarar Pronto)

Avalie criteriosamente todos os itens abaixo durante a pré-visualização e após o render final:

- **Legibilidade e tipografia:** Piso `>= 28px` em 1080p para texto informativo; contraste WCAG aprovado (`hyperframes check`); sem quebra estranha ou texto órfão.
- **Hierarquia e composição:** Foco visual claro em cada beat; elementos dentro da zona title-safe (80%) e action-safe (90%).
- **Ritmo e fluidez:** Entradas dinâmicas, micro-movimento contínuo sem quadros mortos, saídas limpas antes de trocas de cena sem sobreposição acidental.
- **Identidade visual:** Coerência cromática, tipográfica e de movimento com o styleframe do cliente.
- **Sincronização e mídia:** `<video>` sem `play()`/`pause()` manual; transições alinhadas aos picos de áudio; duração da raiz cobrindo todo o filme.
- **Integridade de áudio e vídeo:**
  - `ffprobe`: resolução, fps (`30/1`), `yuv420p`, duração exata e streams H.264 + AAC válidos.
  - `ffmpeg -af volumedetect` e `hyperframes audio`: áudio presente, sem silêncio acidental e sem clipping (`max_volume < -1.0 dB`).
- **Inspeção visual real:** Abrir `contact-sheet.jpg` e quadros-chave extraídos do MP4 final via `view_file` para confirmar ausência de artefatos, textos cortados, canvas em branco ou máscaras desalinhadas.

## 2. Limitações Conhecidas do Google Antigravity Remoto

Ao operar em sessões remotas do Antigravity (contêiner headless Linux Ubuntu 24.04 x86_64):

1. **Sem GPU física (`/dev/dri` ausente):**
   - WebGL1/WebGL2 e Three.js operam via **ANGLE / SwiftShader (Vulkan em software)**.
   - O HyperFrames pode alternar automaticamente de `BeginFrame` para `screenshot capture`, aumentando o tempo de render (ex.: ~1m 58s para 10s @ 1080p com cena 3D + vídeo + Lottie).
   - Path-tracing 3D em software é muito lento: ajuste `--timeout 170000` e `--player-ready-timeout 180000` apenas quando explicitamente necessário, ou prefira `WebGLRenderer` raster.
2. **WebGPU indisponível:** `navigator.gpu` / `requestAdapter()` não possui adaptador físico neste ambiente. Não utilize pipelines dependentes de WebGPU; use WebGL2 / Canvas 2D / SVG.
3. **CPU e Memória limitados (2 vCPUs / ~7,8 GiB RAM):** Evite geração pesada de música por inferência local em CPU (MusicGen) durante loops iterativos rápidos; use áudio procedural ou ativos fornecidos/autorizados.
4. **Sem hardware de saída de áudio:** Não há reprodução em alto-falantes na VM remota; toda conferência sonora é objetiva via `ffprobe`, `volumedetect` e `hyperframes audio`.
5. **Transcrição e modelos sob demanda:** `whisper-cpp` e `parakeet` exigem download/compilação inicial na primeira chamada de transcrição; informe o usuário se a verificação depender deles.
6. **Escopo de inspeção:** Se o usuário não visualizar o MP4 diretamente no chat, informe claramente quais quadros foram inspecionados visualmente e que métricas de áudio/vídeo foram validadas por ferramenta.
