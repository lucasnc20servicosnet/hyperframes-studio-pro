#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const LIBRARY_ROOT = resolve(__dirname, "..");
const CATALOG_PATH = join(LIBRARY_ROOT, "CATALOG.json");

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log(`search-library.mjs — Automatic creative library discovery protocol

USAGE
  node library/scripts/search-library.mjs [OPTIONS]

OPTIONS
  --query <text>      Keywords (name, description, tags, parameters, origin)
  --category <slug>   Filter by official category slug
  --tag <tag>         Filter by tag
  --status <state>    Filter by validationStatus: experimental | validado | aprovado
  --engine <name>     Filter by dependency/runtime (e.g. gsap, three, d3, lottie, svg)
  --include-experimental  Include experimental items (included by default with lower rank)
  --json              Output structured JSON results
  -h, --help          Show this help text
`);
  process.exit(0);
}

function getArg(flag) {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : null;
}

const jsonMode = args.includes("--json");
const query = (getArg("--query") || "").trim().toLowerCase();
const category = getArg("--category");
const tag = getArg("--tag")?.toLowerCase();
const statusFilter = getArg("--status");
const engine = getArg("--engine")?.toLowerCase();

if (!existsSync(CATALOG_PATH)) {
  console.error(`Missing catalog at ${CATALOG_PATH}`);
  process.exit(1);
}

const catalog = JSON.parse(readFileSync(CATALOG_PATH, "utf-8"));
const statusRank = { aprovado: 3, validado: 2, experimental: 1 };
const terms = query.split(/\s+/).filter(Boolean);

const matches = [];
for (const item of catalog.items || []) {
  if (category && item.category !== category) continue;
  if (statusFilter && item.validationStatus !== statusFilter) continue;
  if (tag && !(item.tags || []).some((t) => t.toLowerCase() === tag)) continue;
  if (engine && !(item.dependencies || []).some((d) => d.name.toLowerCase().includes(engine))) continue;

  let score = statusRank[item.validationStatus] || 0;
  if (terms.length > 0) {
    const haystack = [
      item.id,
      item.name,
      item.description,
      item.category,
      ...(item.tags || []),
      ...(item.dependencies || []).map((d) => d.name),
      item.origin || "",
    ]
      .join(" ")
      .toLowerCase();

    let hits = 0;
    for (const term of terms) {
      if (haystack.includes(term)) hits++;
      if ((item.tags || []).some((t) => t.toLowerCase() === term)) hits += 2;
      if (item.id.toLowerCase().includes(term)) hits += 2;
    }
    if (hits === 0) continue;
    score += hits * 10;
  }

  matches.push({
    score,
    id: item.id,
    name: item.name,
    category: item.category,
    version: item.version,
    validationStatus: item.validationStatus,
    tags: item.tags,
    source: item.source,
    example: item.example,
    demo: item.demo,
    dependencies: (item.dependencies || []).map((d) => `${d.name}@${d.version}`),
    description: item.description,
    note: item.validationStatus === "experimental" ? "EXPERIMENTAL: validar/revisar antes de usar em produção" : undefined,
  });
}

matches.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));

if (jsonMode) {
  console.log(
    JSON.stringify(
      {
        ok: true,
        query: query || null,
        filters: { category: category || null, tag: tag || null, status: statusFilter || null, engine: engine || null },
        totalCatalogItems: (catalog.items || []).length,
        matchCount: matches.length,
        results: matches,
      },
      null,
      2,
    ),
  );
} else {
  console.log(`Library Search (${matches.length} matches across ${(catalog.items || []).length} catalog items):`);
  for (const m of matches) {
    console.log(`  - [${m.validationStatus.toUpperCase()}] ${m.id} (${m.category}) v${m.version} — ${m.name}`);
    console.log(`      src: ${m.source} | deps: ${m.dependencies.join(", ")}`);
  }
}
