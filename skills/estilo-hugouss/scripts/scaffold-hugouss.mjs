#!/usr/bin/env node
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, "../../..");

const FORMATS = {
  "3:2": { width: 1620, height: 1080, label: "1620x1080 (3:2 Referência)" },
  "16:9": { width: 1920, height: 1080, label: "1920x1080 (16:9 Widescreen)" },
  "9:16": { width: 1080, height: 1920, label: "1080x1920 (9:16 Vertical)" },
};

const COMPONENTS = [
  "categories/efeitos-visuais/editorial-dot-bokeh-backdrop/src/editorial-dot-bokeh-backdrop.html",
  "categories/composicao-digital/editorial-viewfinder-hud/src/editorial-viewfinder-hud.html",
  "categories/tipografia-cinetica/editorial-serif-blur-reveal/src/editorial-serif-blur-reveal.html",
  "categories/infograficos/protruding-donut-callout/src/protruding-donut-callout.html",
  "categories/motion-design-2d/editorial-certificate-stamp/src/editorial-certificate-stamp.html",
  "categories/motion-design-2d/editorial-calendar-stack/src/editorial-calendar-stack.html",
  "categories/composicao-digital/mobile-search-profile-flow/src/mobile-search-profile-flow.html",
  "categories/infograficos/thermal-drop-frost-gauge/src/thermal-drop-frost-gauge.html",
  "categories/estilos-editoriais/split-talking-head-card/src/split-talking-head-card.html",
];

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log(`scaffold-hugouss.mjs — Cria um projeto HyperFrames completo no estilo "estilo-hugouss"

USAGE
  node skills/estilo-hugouss/scripts/scaffold-hugouss.mjs --out <dir> [--format 3:2|16:9|9:16] [--title "<titulo>"]

OPTIONS
  --out <dir>         Diretório de saída do novo projeto HyperFrames
  --format <aspect>   Proporção do canvas: 3:2 (1620x1080, padrão), 16:9 (1920x1080) ou 9:16 (1080x1920)
  --title <texto>     Título do documento HTML
  --library-root <d>  Caminho opcional para a pasta library/ do repositório
  -h, --help          Exibe esta ajuda
`);
  process.exit(0);
}

function getArg(flag) {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : null;
}

const outArg = getArg("--out");
if (!outArg) {
  console.error("Erro: informe --out <diretorio-do-projeto>");
  process.exit(2);
}

const formatKey = getArg("--format") || "3:2";
const fmt = FORMATS[formatKey];
if (!fmt) {
  console.error(`Formato inválido '${formatKey}'. Use: 3:2, 16:9 ou 9:16.`);
  process.exit(2);
}

const title = getArg("--title") || "Projeto Estilo HugoUSS — HyperFrames";
const libRoot = resolve(getArg("--library-root") || join(REPO_ROOT, "library"));
const outDir = resolve(outArg);

if (!existsSync(libRoot)) {
  console.error(`Biblioteca não encontrada em: ${libRoot}`);
  process.exit(1);
}

mkdirSync(join(outDir, "compositions"), { recursive: true });
mkdirSync(join(outDir, "assets", "fonts"), { recursive: true });
mkdirSync(join(outDir, "assets", "vendor", "gsap"), { recursive: true });

// 1. Copy all 9 approved components
for (const rel of COMPONENTS) {
  const src = join(libRoot, rel);
  if (!existsSync(src)) {
    console.error(`Componente ausente na biblioteca: ${src}`);
    process.exit(1);
  }
  const fileName = rel.split("/").pop();
  cpSync(src, join(outDir, "compositions", fileName));
}

// 2. Copy offline editorial & HUD fonts
const serifFontDir = join(libRoot, "categories/tipografia-cinetica/editorial-serif-blur-reveal/assets/fonts");
const hudFontDir = join(libRoot, "categories/composicao-digital/editorial-viewfinder-hud/assets/fonts");
for (const fontFile of ["editorial-roman-bold.woff2", "editorial-roman-reg.woff2", "editorial-italic.woff2"]) {
  cpSync(join(serifFontDir, fontFile), join(outDir, "assets", "fonts", fontFile));
}
cpSync(join(hudFontDir, "courier-prime.woff2"), join(outDir, "assets", "fonts", "courier-prime.woff2"));

// 3. Copy GSAP bundle
const gsapSrc = join(REPO_ROOT, "node_modules/gsap/dist/gsap.min.js");
if (!existsSync(gsapSrc)) {
  console.error(`GSAP não encontrado em ${gsapSrc}. Execute 'npm ci' na raiz do estúdio.`);
  process.exit(1);
}
cpSync(gsapSrc, join(outDir, "assets", "vendor", "gsap", "gsap.min.js"));

// 4. Generate landscape or portrait responsive host zones
const isPortrait = formatKey === "9:16";
const cssLayout = isPortrait
  ? `      .full { position: absolute; left: 0; top: 0; width: ${fmt.width}px; height: ${fmt.height}px; pointer-events: none; }
      .cal-safe { position: absolute; left: 100px; top: 320px; width: 720px; height: 880px; pointer-events: none; }
      .type-zone { position: absolute; left: 110px; top: 300px; width: 770px; height: 290px; pointer-events: none; }
      .hero-zone { position: absolute; left: 95px; top: 570px; width: 690px; height: 670px; pointer-events: none; }`
  : `      .full { position: absolute; left: 0; top: 0; width: ${fmt.width}px; height: ${fmt.height}px; pointer-events: none; }
      .type-zone { position: absolute; left: 0; top: 0; width: ${Math.round(fmt.width * 0.52)}px; height: ${fmt.height}px; pointer-events: none; }
      .hero-zone { position: absolute; left: ${Math.round(fmt.width * 0.45)}px; top: 0; width: ${Math.round(fmt.width * 0.55)}px; height: ${fmt.height}px; pointer-events: none; }`;

const typeW = isPortrait ? 770 : Math.round(fmt.width * 0.52);
const typeH = isPortrait ? 290 : fmt.height;
const heroW = isPortrait ? 690 : Math.round(fmt.width * 0.55);
const heroH = isPortrait ? 670 : fmt.height;
const alignVal = isPortrait ? "center" : "left";
const hudSafeAttr = isPortrait ? "\n        data-layout-allow-safe-zone" : "";

const introSlot = isPortrait
  ? `      <!-- Cena 1 (0.0 - 3.8s): Abertura Calendário Editorial -->
      <div
        id="c1-bg"
        class="clip full"
        style="z-index:1"
        data-track-kind="graphics"
        data-composition-id="editorial-dot-bokeh-backdrop"
        data-composition-src="compositions/editorial-dot-bokeh-backdrop.html"
        data-width="${fmt.width}"
        data-height="${fmt.height}"
        data-start="0"
        data-duration="3.8"
      ></div>
      <div
        id="c1-cal"
        class="clip cal-safe"
        style="z-index:3"
        data-track-kind="graphics"
        data-composition-id="editorial-calendar-stack"
        data-composition-src="compositions/editorial-calendar-stack.html"
        data-width="720"
        data-height="880"
        data-start="0"
        data-duration="3.8"
      ></div>`
  : `      <!-- Cena 1 (0.0 - 3.8s): Abertura Split Talking-Head Card -->
      <div
        id="c1-split"
        class="clip full"
        style="z-index:2"
        data-track-kind="graphics"
        data-composition-id="split-talking-head-card"
        data-composition-src="compositions/split-talking-head-card.html"
        data-width="${fmt.width}"
        data-height="${fmt.height}"
        data-variable-values='{"cardTitle":"Gancho Inicial","cardHighlight":"sua tese","cardBadge":"","captionLine":"Apresente sua ideia com clareza e ritmo."}'
        data-start="0"
        data-duration="3.8"
      ></div>`;

const indexHtml = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${fmt.width}, height=${fmt.height}, initial-scale=1.0" />
    <title>${title.replace(/[<>&"]/g, "")}</title>
    <script src="assets/vendor/gsap/gsap.min.js"></script>
    <style>
      html, body, #root {
        margin: 0;
        padding: 0;
        width: ${fmt.width}px;
        height: ${fmt.height}px;
        overflow: hidden;
        background: #fbfafa;
      }
${cssLayout}
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="main"
      data-width="${fmt.width}"
      data-height="${fmt.height}"
      data-start="0"
      data-duration="15.0"
    >
${introSlot}

      <!-- Cena 2 (3.8 - 7.6s): Fundo Bokeh + HUD + Manchete + Donut Saliente -->
      <div
        id="c2-bg"
        class="clip full"
        style="z-index:1"
        data-track-kind="graphics"
        data-composition-id="editorial-dot-bokeh-backdrop"
        data-composition-src="compositions/editorial-dot-bokeh-backdrop.html"
        data-width="${fmt.width}"
        data-height="${fmt.height}"
        data-start="3.8"
        data-duration="3.8"
      ></div>
      <div
        id="c2-hud"
        class="clip full"
        style="z-index:4"
        data-track-kind="graphics"
        data-composition-id="editorial-viewfinder-hud"
        data-composition-src="compositions/editorial-viewfinder-hud.html"
        data-width="${fmt.width}"
        data-height="${fmt.height}"${hudSafeAttr}
        data-variable-values='{"startOffsetSeconds":4}'
        data-start="3.8"
        data-duration="3.8"
      ></div>
      <div
        id="c2-type"
        class="clip type-zone"
        style="z-index:3"
        data-track-kind="graphics"
        data-composition-id="editorial-serif-blur-reveal"
        data-composition-src="compositions/editorial-serif-blur-reveal.html"
        data-width="${typeW}"
        data-height="${typeH}"
        data-variable-values='{"headlineLead":"Um detalhe\\nmuda","headlineAccent":"tudo.","subline":"e comprova o argumento.","align":"${alignVal}"}'
        data-start="3.8"
        data-duration="3.6"
      ></div>
      <div
        id="c2-donut"
        class="clip hero-zone"
        style="z-index:3"
        data-track-kind="graphics"
        data-composition-id="protruding-donut-callout"
        data-composition-src="compositions/protruding-donut-callout.html"
        data-width="${heroW}"
        data-height="${heroH}"
        data-variable-values='{"percentage":35,"calloutLabel":"destaque"}'
        data-start="3.8"
        data-duration="3.8"
      ></div>

      <!-- Cena 3 (7.6 - 11.2s): Certificado com Carimbo e Clique -->
      <div
        id="c3-bg"
        class="clip full"
        style="z-index:1"
        data-track-kind="graphics"
        data-composition-id="editorial-dot-bokeh-backdrop"
        data-composition-src="compositions/editorial-dot-bokeh-backdrop.html"
        data-width="${fmt.width}"
        data-height="${fmt.height}"
        data-start="7.6"
        data-duration="3.6"
      ></div>
      <div
        id="c3-hud"
        class="clip full"
        style="z-index:4"
        data-track-kind="graphics"
        data-composition-id="editorial-viewfinder-hud"
        data-composition-src="compositions/editorial-viewfinder-hud.html"
        data-width="${fmt.width}"
        data-height="${fmt.height}"${hudSafeAttr}
        data-variable-values='{"startOffsetSeconds":8}'
        data-start="7.6"
        data-duration="3.6"
      ></div>
      <div
        id="c3-type"
        class="clip type-zone"
        style="z-index:3"
        data-track-kind="graphics"
        data-composition-id="editorial-serif-blur-reveal"
        data-composition-src="compositions/editorial-serif-blur-reveal.html"
        data-width="${typeW}"
        data-height="${typeH}"
        data-variable-values='{"headlineLead":"A validação","headlineAccent":"oficial.","subline":" ","align":"${alignVal}"}'
        data-start="7.6"
        data-duration="3.6"
      ></div>
      <div
        id="c3-cert"
        class="clip hero-zone"
        style="z-index:3"
        data-track-kind="graphics"
        data-composition-id="editorial-certificate-stamp"
        data-composition-src="compositions/editorial-certificate-stamp.html"
        data-width="${heroW}"
        data-height="${heroH}"
        data-variable-values='{"docTitle":"Registro Oficial","docSubtitle":"protocolo validado","stampText":"aprovada"}'
        data-start="7.6"
        data-duration="3.6"
      ></div>

      <!-- Cena 4 (11.2 - 15.0s): Termômetro Quente->Fria com Flocos -->
      <div
        id="c4-bg"
        class="clip full"
        style="z-index:1"
        data-track-kind="graphics"
        data-composition-id="editorial-dot-bokeh-backdrop"
        data-composition-src="compositions/editorial-dot-bokeh-backdrop.html"
        data-width="${fmt.width}"
        data-height="${fmt.height}"
        data-start="11.2"
        data-duration="3.8"
      ></div>
      <div
        id="c4-hud"
        class="clip full"
        style="z-index:4"
        data-track-kind="graphics"
        data-composition-id="editorial-viewfinder-hud"
        data-composition-src="compositions/editorial-viewfinder-hud.html"
        data-width="${fmt.width}"
        data-height="${fmt.height}"${hudSafeAttr}
        data-variable-values='{"startOffsetSeconds":11}'
        data-start="11.2"
        data-duration="3.8"
      ></div>
      <div
        id="c4-type"
        class="clip type-zone"
        style="z-index:3"
        data-track-kind="graphics"
        data-composition-id="editorial-serif-blur-reveal"
        data-composition-src="compositions/editorial-serif-blur-reveal.html"
        data-width="${typeW}"
        data-height="${typeH}"
        data-variable-values='{"headlineLead":"Ritmo parado,\\nresultado","headlineAccent":"frio.","subline":" ","align":"${alignVal}"}'
        data-start="11.2"
        data-duration="3.8"
      ></div>
      <div
        id="c4-frost"
        class="clip hero-zone"
        style="z-index:3"
        data-track-kind="graphics"
        data-composition-id="thermal-drop-frost-gauge"
        data-composition-src="compositions/thermal-drop-frost-gauge.html"
        data-width="${heroW}"
        data-height="${heroH}"
        data-variable-values='{"statusBadge":"@exemplo","subStatus":"último post: há 2 anos"}'
        data-start="11.2"
        data-duration="3.8"
      ></div>

      <script>
        window.__timelines = window.__timelines || {};
        window.__timelines["main"] = gsap.timeline({ paused: true });
      </script>
    </div>
  </body>
</html>
`;

writeFileSync(join(outDir, "index.html"), indexHtml, "utf-8");
console.log(JSON.stringify({ ok: true, outDir, format: fmt.label, componentsCopied: COMPONENTS.length }, null, 2));
