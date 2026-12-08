#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { sourceFingerprint } from "./check-duplicates.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const LIBRARY_ROOT = resolve(__dirname, "..");
const CATALOG_PATH = join(LIBRARY_ROOT, "CATALOG.json");

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log(`promote-component.mjs — Safely promote component state and bump SemVer

USAGE
  node library/scripts/promote-component.mjs --id <id> --to <validado|aprovado> [--bump patch|minor|major] [--approved-by-user] [--note "<msg>"]

RULES
  - experimental -> validado: runs real validate-library.mjs --test-components --render-demos.
  - validado -> aprovado: REQUIRES explicit --approved-by-user flag and existing validado state + visual demo.
`);
  process.exit(0);
}

function getArg(flag) {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : null;
}

const id = getArg("--id");
const targetState = getArg("--to");
const bump = getArg("--bump") || "minor";
const approvedByUser = args.includes("--approved-by-user");
const note = getArg("--note") || `Promovido para ${targetState}`;

if (!id || !["validado", "aprovado"].includes(targetState)) {
  console.error("Usage error: provide --id <id> and --to <validado|aprovado>");
  process.exit(2);
}

const catalog = JSON.parse(readFileSync(CATALOG_PATH, "utf-8"));
const item = (catalog.items || []).find((i) => i.id === id);
if (!item) {
  console.error(`Component '${id}' not found in CATALOG.json`);
  process.exit(1);
}

if (targetState === "aprovado") {
  if (!approvedByUser) {
    console.error("REFUSED: Promotion to 'aprovado' requires explicit --approved-by-user authorization.");
    process.exit(1);
  }
  if (item.validationStatus !== "validado" && item.validationStatus !== "aprovado") {
    console.error(`REFUSED: Component '${id}' must be 'validado' before promoting to 'aprovado' (current: ${item.validationStatus}).`);
    process.exit(1);
  }
}

// Run full validation + harness check + demo render
const valRaw = execFileSync(
  "node",
  [join(__dirname, "validate-library.mjs"), "--id", id, "--test-components", "--render-demos", "--json"],
  { encoding: "utf-8" },
);
const valRes = JSON.parse(valRaw);
if (!valRes.ok) {
  console.error("Validation failed, cannot promote:", JSON.stringify(valRes, null, 2));
  process.exit(1);
}

// Bump SemVer
const [maj, min, pat] = item.version.split("-")[0].split(".").map(Number);
let nextVersion = item.version;
if (bump === "major") nextVersion = `${maj + 1}.0.0`;
else if (bump === "minor") nextVersion = `${maj}.${min + 1}.0`;
else nextVersion = `${maj}.${min}.${pat + 1}`;

const compDir = join(LIBRARY_ROOT, "categories", item.category, item.id);
const manifestPath = join(compDir, "component.json");
const manifest = JSON.parse(readFileSync(manifestPath, "utf-8"));
const srcAbs = join(LIBRARY_ROOT, item.source);
const srcHash = sourceFingerprint(readFileSync(srcAbs, "utf-8")).hash;

manifest.version = nextVersion;
manifest.validationStatus = targetState;
manifest.sourceHash = srcHash;
manifest.lastValidatedAt = new Date().toISOString();

Object.assign(item, manifest);
catalog.updatedAt = new Date().toISOString();

writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf-8");
writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2) + "\n", "utf-8");

const changelogPath = join(compDir, "CHANGELOG.md");
const existingLog = existsSync(changelogPath) ? readFileSync(changelogPath, "utf-8") : `# Changelog — ${id}\n`;
const entry = `\n## [${nextVersion}] - ${new Date().toISOString().slice(0, 10)}\n- Estado: \`${targetState}\` — ${note}\n`;
writeFileSync(changelogPath, existingLog.trimEnd() + "\n" + entry, "utf-8");

console.log(JSON.stringify({ ok: true, id, version: nextVersion, validationStatus: targetState, testSummary: valRes.componentTests }, null, 2));
