# Especificação Técnica — A Arquitetura dos R$ 3 Milhões (Vídeo 01)

- **Projeto:** `projects/arquitetura-tres-milhoes`
- **Formato:** `1080×1920` (`9:16`), `30 fps`, MP4 H.264 `yuv420p`, áudio preservado integralmente (`119.701333s`, 3591 quadros).
- **Trilhas:** Alternância explícita de pistas (`track-1` / `track-2`) para sobreposições limpas (`0.25s`) via `clipPath` / match-cut geométrico; `voiceover.wav` em `track-0`.
- **Motores gráficos locais (vendor):**
  - GSAP `3.15.0` + `CustomEase` com curvas de 5 estágios (preparação, antecipação, deslocamento principal, compensação/overshoot, estabilização) e proxied `onUpdate` determinístico em `window.__timelines["scene-XX"]`.
  - Three.js `0.187.0` ESM WebGL2 (`Scene 01` plataformas 3D rasantes, `Scene 09` colapso de centralização e redistribuição, `Scene 10` contraste estrutural faturamento x lucro e dolly-out final), com `renderer.compileAsync`, `readPixels` no `buildReady` e projeção 3D->2D (`Vector3.project(camera)`) sem flicker ou deslizamento.
  - D3 `7.9.0` + SVG para medidores de equilíbrio, canais de funil conectados e diagramas escaláveis sem nenhum texto.
- **Áreas seguras Verticais (`Reels / TikTok / Shorts`):**
  - Zona nobre superior-central: `y: 288..840`, `x: 160..920`.
  - Zona inferior abaixo de `y = 840`: docks e indicadores de progresso centrados com largura `<= 440px` (`x: 320..760`, acima de `y = 1240`).
- **Conformidade:** `hyperframes lint --strict`, `check --json`, `snapshot --review` em batidas e costuras, render `--strict-all --quality high --workers 2 --no-low-memory-mode` (com segmentação nativa / retomada se necessário para concluir 3591 frames dentro da janela de execução) e validação por `ffprobe`, `volumedetect`, `hyperframes audio` e inspeção direta do MP4.
