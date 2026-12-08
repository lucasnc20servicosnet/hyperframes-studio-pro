#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";

const MAX_BYTES = 2 * 1024 * 1024; // 2 MiB Antigravity Remote Personal Skill cap
const MAX_FILES = 100;             // 100 files Antigravity Remote Personal Skill cap
const MAX_BODY_BYTES = 24000;      // 24,000 bytes preloaded body ceiling
const MAX_BODY_LINES = 500;        // 500 lines standard bound
const MAX_NAME_LEN = 64;
const MAX_DESC_LEN = 1024;

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log(`validate-skill.mjs — Validate skill structure against Antigravity Remote limits

USAGE
  node scripts/validate-skill.mjs [--skill-dir <dir>] [--zip-out <file.zip>] [--json] [--help]

OPTIONS
  --skill-dir <dir>   Skill folder to validate (default: parent folder of scripts/)
  --zip-out <file>    Build an upload-ready zip archive containing <skill-name>/...
  --json              Print structured JSON report
  -h, --help          Show this help text
`);
  process.exit(0);
}

const jsonMode = args.includes("--json");
const dirIdx = args.indexOf("--skill-dir");
const skillDir = resolve(dirIdx >= 0 && args[dirIdx + 1] ? args[dirIdx + 1] : resolve(dirname(new URL(import.meta.url).pathname), ".."));
const zipIdx = args.indexOf("--zip-out");
const zipOut = zipIdx >= 0 && args[zipIdx + 1] ? resolve(zipIdx >= 0 ? args[zipIdx + 1] : "") : null;

const errors = [];
const warnings = [];

const skillMdPath = join(skillDir, "SKILL.md");
if (!existsSync(skillMdPath)) {
  errors.push("Missing required SKILL.md");
}

let frontmatter = {};
let body = "";
if (existsSync(skillMdPath)) {
  const raw = readFileSync(skillMdPath, "utf-8");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    errors.push("SKILL.md must start with valid YAML frontmatter delimited by ---");
  } else {
    const yamlBlock = match[1];
    body = match[2];
    const nameMatch = yamlBlock.match(/^name:\s*(.+)$/m);
    const descInline = yamlBlock.match(/^description:\s*([^>|\n].*)$/m);
    const descFolded = yamlBlock.match(/^description:\s*[>|]-?\r?\n((?:[ \t]+.*\r?\n?)+)/m);

    if (nameMatch) {
      frontmatter.name = nameMatch[1].trim().replace(/^["']|["']$/g, "");
    }
    if (descFolded) {
      frontmatter.description = descFolded[1]
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
        .join(" ");
    } else if (descInline) {
      frontmatter.description = descInline[1].trim().replace(/^["']|["']$/g, "");
    }
  }

  const folderName = basename(skillDir);
  if (!frontmatter.name) {
    errors.push("Frontmatter missing 'name'");
  } else {
    if (!/^[a-z0-9-]+$/.test(frontmatter.name)) {
      errors.push(`Invalid name '${frontmatter.name}': must be lowercase alphanumeric + hyphens`);
    }
    if (frontmatter.name.length > MAX_NAME_LEN) {
      errors.push(`Name exceeds ${MAX_NAME_LEN} chars (${frontmatter.name.length})`);
    }
    if (frontmatter.name !== folderName) {
      warnings.push(`Frontmatter name '${frontmatter.name}' differs from folder '${folderName}'`);
    }
  }

  if (!frontmatter.description) {
    errors.push("Frontmatter missing 'description'");
  } else if (frontmatter.description.length > MAX_DESC_LEN) {
    errors.push(`Description exceeds ${MAX_DESC_LEN} chars (${frontmatter.description.length})`);
  }

  const bodyBytes = Buffer.byteLength(body, "utf-8");
  const bodyLines = body.split(/\r?\n/).length;
  if (bodyBytes > MAX_BODY_BYTES) {
    errors.push(`SKILL.md body (${bodyBytes} bytes) exceeds 24,000 byte preloaded limit`);
  }
  if (bodyLines >= MAX_BODY_LINES) {
    warnings.push(`SKILL.md body has ${bodyLines} lines (recommended < ${MAX_BODY_LINES})`);
  }

  const refs = [...body.matchAll(/`((?:references|scripts|examples)\/[^`\s]+)`/g)].map((m) => m[1]);
  for (const rel of refs) {
    if (!existsSync(join(skillDir, rel))) {
      errors.push(`Referenced file missing: ${rel}`);
    }
    const parts = rel.split("/");
    if (parts.length !== 2) {
      warnings.push(`Reference '${rel}' is nested deeper than one level`);
    }
  }
}

const files = [];
let totalBytes = 0;
function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (entry === ".DS_Store" || entry === "__pycache__" || entry === "node_modules") continue;
    const full = join(dir, entry);
    const lst = lstatSync(full);
    if (lst.isSymbolicLink()) {
      errors.push(`Symlink not allowed in portable skill package: ${relative(skillDir, full)}`);
      continue;
    }
    if (lst.isDirectory()) {
      walk(full);
    } else if (lst.isFile()) {
      const st = statSync(full);
      files.push({ path: relative(skillDir, full), bytes: st.size });
      totalBytes += st.size;
      if (/\.(env|pem|key)$/i.test(entry)) {
        errors.push(`Sensitive file detected: ${relative(skillDir, full)}`);
      }
    }
  }
}
walk(skillDir);

if (files.length > MAX_FILES) {
  errors.push(`File count (${files.length}) exceeds Antigravity Remote limit of ${MAX_FILES}`);
}
if (totalBytes > MAX_BYTES) {
  errors.push(`Total size (${totalBytes} bytes) exceeds Antigravity Remote limit of ${MAX_BYTES} bytes (2 MiB)`);
}

let zipPath = null;
if (zipOut && errors.length === 0) {
  mkdirSync(dirname(zipOut), { recursive: true });
  const parentDir = dirname(skillDir);
  const folderName = basename(skillDir);
  const pyCode = `
import os, zipfile, sys
parent, folder, out_zip = sys.argv[1], sys.argv[2], sys.argv[3]
root = os.path.join(parent, folder)
with zipfile.ZipFile(out_zip, 'w', compression=zipfile.ZIP_DEFLATED) as zf:
    for dp, dns, fns in os.walk(root):
        dns[:] = [d for d in dns if d not in ('__pycache__', 'node_modules')]
        for fn in sorted(fns):
            if fn == '.DS_Store':
                continue
            full = os.path.join(dp, fn)
            rel = os.path.relpath(full, parent)
            zf.write(full, rel)
`;
  execFileSync("python3", ["-c", pyCode, parentDir, folderName, zipOut], { stdio: "pipe" });
  zipPath = zipOut;
}

const result = {
  ok: errors.length === 0,
  skillDir,
  name: frontmatter.name || null,
  descriptionLength: frontmatter.description ? frontmatter.description.length : 0,
  bodyLines: body ? body.split(/\r?\n/).length : 0,
  bodyBytes: body ? Buffer.byteLength(body, "utf-8") : 0,
  fileCount: files.length,
  maxFiles: MAX_FILES,
  totalBytes,
  maxBytes: MAX_BYTES,
  zipArchive: zipPath ? { path: zipPath, bytes: statSync(zipPath).size } : null,
  errors,
  warnings,
};

if (jsonMode) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(`validate-skill (${result.name || basename(skillDir)}): ${result.ok ? "VALID" : "INVALID"}`);
  console.log(`  Files: ${result.fileCount} / ${MAX_FILES}`);
  console.log(`  Size:  ${result.totalBytes} / ${MAX_BYTES} bytes (${(result.totalBytes / 1024).toFixed(1)} KiB)`);
  console.log(`  Body:  ${result.bodyLines} lines, ${result.bodyBytes} bytes`);
  if (zipPath) console.log(`  Zip:   ${zipPath} (${result.zipArchive.bytes} bytes)`);
  if (warnings.length) console.log("  Warnings:", warnings);
  if (errors.length) console.error("  Errors:", errors);
}

process.exit(result.ok ? 0 : 1);
