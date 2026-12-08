# Motion Design Avançado e Diretrizes Anti-Amadorismo

Consulte `/hyperframes` (`references/runtimes.md` e `references/motion.md`) para a sintaxe de runtime e busque primeiro no `/hyperframes-registry` antes de construir efeitos do zero.

## 1. Padrões Técnicos de Motion Design Determinístico

- **Tipografia cinética:** Anime palavras/blocos com máscaras `overflow: hidden` + `gsap.fromTo` (transforms `x/y/scale` e `opacity`), combinando entrada rápida (`power3.out` / `back.out`) e micro-deriva contínua (nada congela 100% estático em cena ativa).
- **Máscaras e revelações:** Use `clip-path: inset(...)` / `polygon(...)` animados via GSAP e `<svg><defs><mask>` para recortar `<video>` ou camadas 3D com precisão sub-pixel. Para elementos SVG, use sempre `svgOrigin: "cx cy"` ao rotacionar/escalar.
- **Animações vetoriais & Morphing:** Desenho progressivo com `stroke-dasharray` / `stroke-dashoffset`, arcos calculados via D3 (`d3.arc()`), Lottie SVG (`window.__hfLottie`) ou dotLottie WASM local.
- **Anime.js v4:** Instancie com `{ autoplay: false }`, registre em `window.__hfAnime` e use `anime.createSeededRandom(seed)`.
- **Composição 3D (Three.js + WebGL2):**
  - Use `THREE.WebGLRenderer` (raster WebGL2; compatível com SwiftShader remoto).
  - Registre setup em `window.__hf.buildReady["<id>"]` aguardando `await renderer.compileAsync(scene, camera)` + `gl.readPixels` de aquecimento.
  - Desenhe exclusivamente no evento `hf-seek` convertendo o tempo global para tempo local da cena.
- **Partículas, parallax e texturas:** Todo ruído, posição inicial ou variação orgânica deve usar PRNG determinístico (`mulberry32`) parametrizado por `e.detail.time`. Nunca use `Math.random()` sem seed ou `requestAnimationFrame` como relógio.
- **Motion blur, shaders e efeitos:** Priorize transições de shader e efeitos oficiais do catálogo (`hyperframes catalog`) ou canvas/WebGL determinístico; evite filtros CSS pesados que alterem layout ou degradem captura em software GL.
- **Sincronia com áudio:** Marque timestamps de batida (`hyperframes audio --only moments` ou beats no roteiro) e ancore impactos visuais 1–2 frames antes ou exatamente no pico sonoro.

## 2. Anti-Padrões Expressamente Proibidos

Rejeite e refatore imediatamente qualquer composição que apresente:

1. **Aparência de apresentação de slides:** Bullet lists centralizadas, blocos estáticos aparecendo em fade simples um atrás do outro.
2. **Estética genérica de interface web:** Cards com borda padrão de dashboard SaaS, botões clicáveis decorativos, sombras pesadas de card web sem função cinematográfica.
3. **Templates batidos:** Fundos roxos genéricos com brilho central sem direção de arte, emojis substituindo ícones vetoriais.
4. **Animações repetitivas:** Todas as entradas usando o mesmo `opacity: 0 -> 1, y: 20 -> 0` sem variação de escala, máscara, ritmo ou profundidade.
5. **Excesso de efeitos:** Glitch, partículas e shakes simultâneos sem hierarquia visual ou motivação narrativa.
6. **Tipografia sem personalidade:** Hierarquia plana onde título, rótulo e corpo têm peso/escala parecidos ou caem abaixo de `28px`.
7. **Transições sem propósito:** Cortes ou wipes aleatórios desconectados da batida sonora e do movimento da cena anterior.
