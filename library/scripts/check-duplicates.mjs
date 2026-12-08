#!/usr/bin/env node
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const LIBRARY_ROOT = resolve(__dirname, "..");
const CATALOG_PATH = join(LIBRARY_ROOT, "CATALOG.json");

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log(`check-duplicates.mjs — Detect duplicate or near-duplicate components in the creative library

USAGE
  node library/scripts/check-duplicates.mjs [--id <id>] [--name <name>] [--category <cat>] [--tags t1,t2] [--src <file>] [--ignore-id <id>] [--json]

OPTIONS
  --id <id>           Candidate component ID
  --name <name>       Candidate display name
  --category <cat>    Candidate category slug
  --tags <csv>        Comma-separated tags
  --src <file>        Path to candidate HTML/JS source file for code fingerprint comparison
  --ignore-id <id>    Skip comparing against this existing ID (useful when updating an existing component)
  --json              Emit JSON output
  -h, --help          Show this help text
`);
  process.exit(0);
}

function getArg(flag) {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : null;
}

const jsonMode = args.includes("--json");
const candId = getArg("--id");
const candName = getArg("--name") || "";
const candCategory = getArg("--category") || "";
const candTags = (getArg("--tags") || "")
  .split(",")
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);
const candSrcPath = getArg("--src");
const ignoreId = getArg("--ignore-id");

export function normalizeSource(code) {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/\/\/.*$/gm, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function sourceFingerprint(code) {
  const normalized = normalizeSource(code);
  const hash = createHash("sha256").update(normalized).digest("hex");
  const tokens = new Set(
    normalized
      .toLowerCase()
      .split(/[^a-z0-9_-]+/)
      .filter((t) => t.length >= 3),
  );
  return { hash, tokens };
}

function jaccard(setA, setB) {
  if (!setA.size || !setB.size) return 0;
  let inter = 0;
  for (const x of setA) if (setB.has(x)) inter++;
  return inter / (setA.size + setB.size - inter);
}

function normalizeSlug(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function runCheck() {
  if (!existsSync(CATALOG_PATH)) {
    return { ok: true, duplicates: [], warnings: [], note: "CATALOG.json not initialized yet" };
  }

  const catalog = JSON.parse(readFileSync(CATALOG_PATH, "utf-8"));
  const items = catalog.items || [];
  const duplicates = [];
  const warnings = [];

  let candFp = null;
  if (candSrcPath && existsSync(candSrcPath)) {
    candFp = sourceFingerprint(readFileSync(candSrcPath, "utf-8"));
  }

  // If no candidate args supplied, check internal catalog duplicates across all items
  if (!candId && !candName && !candSrcPath) {
    const seenIds = new Set();
    const seenHashes = new Map();
    for (const item of items) {
      if (seenIds.has(item.id)) {
        duplicates.push({ type: "duplicate_id", id: item.id });
      }
      seenIds.add(item.id);

      const srcAbs = join(LIBRARY_ROOT, item.source);
      if (existsSync(srcAbs)) {
        const fp = sourceFingerprint(readFileSync(srcAbs, "utf-8"));
        if (seenHashes.has(fp.hash)) {
          duplicates.push({
            type: "duplicate_source_hash",
            id: item.id,
            matches: seenHashes.get(fp.hash),
          });
        } else {
          seenHashes.set(fp.hash, item.id);
        }
      }
    }

    // Pairwise code + tag overlap scan
    const fps = items.map((item) => {
      const srcAbs = join(LIBRARY_ROOT, item.source);
      return {
        item,
        fp: existsSync(srcAbs) ? sourceFingerprint(readFileSync(srcAbs, "utf-8")) : null,
      };
    });
    for (let i = 0; i < fps.length; i++) {
      for (let j = i + 1; j < fps.length; j++) {
        const a = fps[i];
        const b = fps[j];
        if (a.fp && b.fp) {
          const sim = jaccard(a.fp.tokens, b.fp.tokens);
          if (sim >= 0.88) {
            duplicates.push({ type: "high_code_similarity", a: a.item.id, b: b.item.id, similarity: Number(sim.toFixed(3)) });
          } else if (sim >= 0.72 && a.item.category === b.item.category) {
            warnings.push({ type: "moderate_code_similarity", a: a.item.id, b: b.item.id, similarity: Number(sim.toFixed(3)) });
          }
        }
      }
    }

    return { ok: duplicates.length === 0, scanned: items.length, duplicates, warnings };
  }

  // Candidate mode
  for (const item of items) {
    if (ignoreId && item.id === ignoreId) continue;

    if (candId && item.id === candId) {
      duplicates.push({ type: "exact_id_collision", id: item.id });
    } else if (candId && normalizeSlug(item.id) === normalizeSlug(candId)) {
      duplicates.push({ type: "normalized_id_collision", id: item.id, candidate: candId });
    }

    if (candName && normalizeSlug(item.name) === normalizeSlug(candName)) {
      warnings.push({ type: "same_name", existingId: item.id, name: item.name });
    }

    const srcAbs = join(LIBRARY_ROOT, item.source);
    if (candFp && existsSync(srcAbs)) {
      const existingFp = sourceFingerprint(readFileSync(srcAbs, "utf-8"));
      if (candFp.hash === existingFp.hash) {
        duplicates.push({ type: "exact_source_hash_match", existingId: item.id });
      } else {
        const sim = jaccard(candFp.tokens, existingFp.tokens);
        if (sim >= 0.88) {
          duplicates.push({ type: "high_code_similarity", existingId: item.id, similarity: Number(sim.toFixed(3)) });
        } else if (sim >= 0.72) {
          warnings.push({ type: "moderate_code_similarity", existingId: item.id, similarity: Number(sim.toFixed(3)) });
        }
      }
    }

    if (candCategory && item.category === candCategory && candTags.length > 0) {
      const itemTags = new Set((item.tags || []).map((t) => t.toLowerCase()));
      const tagSim = jaccard(new Set(candTags), itemTags);
      if (tagSim >= 0.8) {
        warnings.push({ type: "high_category_tag_overlap", existingId: item.id, tagSimilarity: Number(tagSim.toFixed(3)) });
      }
    }
  }

  return { ok: duplicates.length === 0, duplicates, warnings };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const res = runCheck();
  if (jsonMode) {
    console.log(JSON.stringify(res, null, 2));
  } else {
    console.log("Duplicate check:", res.ok ? "CLEAN" : "DUPLICATES FOUND");
    if (res.warnings?.length) console.log("Warnings:", res.warnings);
    if (res.duplicates?.length) console.error("Duplicates:", res.duplicates);
  }
  process.exit(res.ok ? 0 : 1);
}
