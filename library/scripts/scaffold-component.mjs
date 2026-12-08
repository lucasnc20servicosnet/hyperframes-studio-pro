#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { sourceFingerprint } from "./check-duplicates.mjs";
import { OFFICIAL_CATEGORIES } from "./validate-library.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const LIBRARY_ROOT = resolve(__dirname, "..");
const CATALOG_PATH = join(LIBRARY_ROOT, "CATALOG.json");

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log(`scaffold-component.mjs — Create a new experimental component in the creative library

USAGE
  node library/scripts/scaffold-component.mjs --id <slug> --name "<Name>" --category <category> --tags <t1,t2> [--description "<desc>"] [--origin "<origin>"]

OPTIONS
  --id <slug>           Unique kebab-case ID
  --name "<Name>"       Display name
  --category <slug>     One of the 18 official categories
  --tags <csv>          Comma-separated tags
  --description "<txt>" Component description
  --origin "<txt>"      Technique origin
  -h, --help            Show this help text
`);
  process.exit(0);
}

function getArg(flag) {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : null;
}

const id = getArg("--id");
const name = getArg("--name");
const category = getArg("--category");
const tags = (getArg("--tags") || "").split(",").map((s) => s.trim()).filter(Boolean);
const description = getArg("--description") || `Componente reutilizável ${name || id} para HyperFrames.`;
const origin = getArg("--origin") || "Desenvolvido internamente no HyperFrames Studio Pro";

if (!id || !name || !category || tags.length === 0) {
  console.error("Required: --id, --name, --category, --tags");
  process.exit(2);
}
if (!/^[a-z0-9-]+$/.test(id)) {
  console.error(`Invalid --id '${id}': use lowercase kebab-case`);
  process.exit(2);
}
if (!OFFICIAL_CATEGORIES.includes(category)) {
  console.error(`Invalid --category '${category}'. Valid: ${OFFICIAL_CATEGORIES.join(", ")}`);
  process.exit(2);
}

const dupRaw = execFileSync(
  "node",
  [join(__dirname, "check-duplicates.mjs"), "--id", id, "--name", name, "--category", category, "--tags", tags.join(","), "--json"],
  { encoding: "utf-8" },
);
const dupRes = JSON.parse(dupRaw);
if (!dupRes.ok) {
  console.error("Duplicate blocked:", JSON.stringify(dupRes, null, 2));
  process.exit(1);
}

const compDir = join(LIBRARY_ROOT, "categories", category, id);
if (existsSync(compDir)) {
  console.error(`Directory already exists: ${compDir}`);
  process.exit(1);
}

mkdirSync(join(compDir, "src"), { recursive: true });
mkdirSync(join(compDir, "demo"), { recursive: true });

const srcRel = `categories/${category}/${id}/src/${id}.html`;
const exRel = `categories/${category}/${id}/example.html`;
const implRel = `categories/${category}/${id}/README.md`;
const demoRel = `categories/${category}/${id}/demo/preview.png`;

const srcHtml = `<template id="${id}-template">
  <div id="root" data-composition-id="${id}" data-width="1920" data-height="1080" data-duration="3.0">
    <style>
      #root {
        --bg: transparent;
        --fg: #f8fafc;
        --accent: #38bdf8;
        position: relative;
        width: 1920px;
        height: 1080px;
        overflow: hidden;
        background: var(--bg);
        color: var(--fg);
        font-family: "Outfit", sans-serif;
      }
      #stage-box {
        position: absolute;
        left: 192px;
        top: 108px;
        width: 1536px;
        height: 864px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #title {
        font-family: "Archivo Black", sans-serif;
        font-size: 72px;
        margin: 0;
      }
    </style>
    <div id="stage-box">
      <h1 id="title" data-var-text="title">${name}</h1>
    </div>
    <script src="assets/vendor/gsap/gsap.min.js"></script>
    <script>
      (function () {
        const root = document.querySelector('[data-composition-id="${id}"]');
        const tl = gsap.timeline({ paused: true });
        tl.fromTo(root.querySelector("#title"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 0);
        window.__timelines = window.__timelines || {};
        window.__timelines["${id}"] = tl;
      })();
    </script>
  </div>
</template>
`;

const exampleHtml = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <title>Exemplo — ${name}</title>
    <script src="assets/vendor/gsap/gsap.min.js"></script>
    <style>
      html, body, #root { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: #070b14; }
      .scene { position: absolute; inset: 0; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="example-${id}" data-width="1920" data-height="1080" data-start="0" data-duration="3.0">
      <div id="comp-host" class="clip scene" data-track-kind="graphics" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="0" data-duration="3.0"></div>
      <script>
        window.__timelines = window.__timelines || {};
        window.__timelines["example-${id}"] = gsap.timeline({ paused: true });
      </script>
    </div>
  </body>
</html>
`;

const readmeMd = `# ${name} (\`${id}\`)

- **Categoria:** \`${category}\`
- **Versão:** \`0.1.0\`
- **Status:** \`experimental\`
- **Origem:** ${origin}
- **Licença e Direitos:** Uso interno livre para projetos próprios e de clientes; zero ativos proprietários de terceiros.

## Descrição

${description}

## Implementação

1. Copie \`${srcRel}\` para \`compositions/${id}.html\` no projeto HyperFrames.
2. Monte via \`data-composition-src="compositions/${id}.html"\`.
3. Customize os tokens CSS e atributos \`data-var-*\`.

## Limitações Conhecidas

- Componente recém-estruturado em estado \`experimental\`; requer execução de validação e revisão visual antes da promoção.
`;

const changelogMd = `# Changelog — ${id}

## [0.1.0] - 2026-12-08
- Estrutura inicial criada em estado \`experimental\`.
`;

writeFileSync(join(LIBRARY_ROOT, srcRel), srcHtml, "utf-8");
writeFileSync(join(LIBRARY_ROOT, exRel), exampleHtml, "utf-8");
writeFileSync(join(LIBRARY_ROOT, implRel), readmeMd, "utf-8");
writeFileSync(join(compDir, "CHANGELOG.md"), changelogMd, "utf-8");

const srcHash = sourceFingerprint(srcHtml).hash;
const manifest = {
  id,
  name,
  description,
  category,
  tags,
  source: srcRel,
  sourceHash: srcHash,
  parameters: [
    { name: "--bg", type: "color", default: "transparent", description: "Cor de fundo" },
    { name: "--fg", type: "color", default: "#f8fafc", description: "Cor do texto" },
    { name: "--accent", type: "color", default: "#38bdf8", description: "Cor de destaque" },
    { name: "title", type: "data-var-text", default: name, description: "Texto principal" },
  ],
  dependencies: [
    { name: "hyperframes", version: ">=0.10.23" },
    { name: "gsap", version: "3.15.0" },
  ],
  implementation: implRel,
  example: exRel,
  demo: { path: demoRel, captureAt: 1.5 },
  origin,
  licenseAndRights: "Uso interno livre para projetos próprios e de clientes; sem mídias de terceiros.",
  knownLimitations: ["Em estágio experimental; validar lint/check/snapshot antes de promover."],
  version: "0.1.0",
  validationStatus: "experimental",
};

writeFileSync(join(compDir, "component.json"), JSON.stringify(manifest, null, 2) + "\n", "utf-8");

const catalog = JSON.parse(readFileSync(CATALOG_PATH, "utf-8"));
catalog.items.push(manifest);
catalog.updatedAt = new Date().toISOString();
writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2) + "\n", "utf-8");

console.log(JSON.stringify({ ok: true, scaffolded: compDir, validationStatus: "experimental" }, null, 2));
