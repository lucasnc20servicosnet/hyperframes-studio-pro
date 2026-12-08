#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { sourceFingerprint } from "./check-duplicates.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const LIBRARY_ROOT = resolve(__dirname, "..");
const REPO_ROOT = resolve(LIBRARY_ROOT, "..");
const CATALOG_PATH = join(LIBRARY_ROOT, "CATALOG.json");

export const OFFICIAL_CATEGORIES = [
  "motion-design-2d",
  "motion-design-3d",
  "tipografia-cinetica",
  "transicoes",
  "mascaras",
  "efeitos-visuais",
  "shaders",
  "particulas",
  "movimentos-de-camera",
  "legendas-animadas",
  "color-grading",
  "sound-design",
  "tecnicas-de-edicao",
  "identidade-visual",
  "infograficos",
  "composicao-digital",
  "estilos-cinematograficos",
  "estilos-editoriais",
];

const VALID_STATES = new Set(["experimental", "validado", "aprovado"]);
const SEMVER_RE = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
const REQUIRED_FIELDS = [
  "id",
  "name",
  "description",
  "category",
  "tags",
  "source",
  "parameters",
  "dependencies",
  "implementation",
  "example",
  "demo",
  "origin",
  "licenseAndRights",
  "knownLimitations",
  "version",
  "validationStatus",
];

const PRIVACY_PATTERNS = [
  /ghp_[A-Za-z0-9]{20,}/,
  /gho_[A-Za-z0-9]{20,}/,
  /AIza[A-Za-z0-9_-]{30,}/,
  /sk-[A-Za-z0-9]{30,}/,
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /[a-zA-Z0-9._%+-]+@(?!example\.com|hyperframes\.local)[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/,
];

function stageVendorLibs(harnessDir) {
  const vendor = join(harnessDir, "assets", "vendor");
  mkdirSync(join(vendor, "gsap"), { recursive: true });
  mkdirSync(join(vendor, "three"), { recursive: true });
  mkdirSync(join(vendor, "animejs"), { recursive: true });
  mkdirSync(join(vendor, "lottie-web"), { recursive: true });
  mkdirSync(join(vendor, "dotlottie-web"), { recursive: true });
  mkdirSync(join(vendor, "d3"), { recursive: true });

  const copyIf = (srcRel, dstDir) => {
    const src = join(REPO_ROOT, srcRel);
    if (existsSync(src)) cpSync(src, join(dstDir, basename(src)));
  };

  copyIf("node_modules/gsap/dist/gsap.min.js", join(vendor, "gsap"));
  copyIf("node_modules/gsap/dist/CustomEase.min.js", join(vendor, "gsap"));
  copyIf("node_modules/gsap/dist/MotionPathPlugin.min.js", join(vendor, "gsap"));
  copyIf("node_modules/three/build/three.module.js", join(vendor, "three"));
  copyIf("node_modules/three/build/three.core.js", join(vendor, "three"));
  copyIf("node_modules/animejs/dist/bundles/anime.umd.min.js", join(vendor, "animejs"));
  copyIf("node_modules/animejs/dist/bundles/anime.esm.min.js", join(vendor, "animejs"));
  copyIf("node_modules/lottie-web/build/player/lottie.min.js", join(vendor, "lottie-web"));
  copyIf("node_modules/@lottiefiles/dotlottie-web/dist/index.js", join(vendor, "dotlottie-web"));
  copyIf("node_modules/@lottiefiles/dotlottie-web/dist/dotlottie-player.wasm", join(vendor, "dotlottie-web"));
  copyIf("node_modules/d3/dist/d3.min.js", join(vendor, "d3"));
}

function testComponentInHarness(item, renderDemos, demoAt) {
  const tmpDir = mkdtempSync(join(tmpdir(), `hf-lib-test-${item.id}-`));
  try {
    mkdirSync(join(tmpDir, "compositions"), { recursive: true });
    stageVendorLibs(tmpDir);

    const srcAbs = join(LIBRARY_ROOT, item.source);
    const exampleAbs = join(LIBRARY_ROOT, item.example);
    cpSync(srcAbs, join(tmpDir, "compositions", `${item.id}.html`));
    cpSync(exampleAbs, join(tmpDir, "index.html"));

    const compAssetsDir = join(dirname(dirname(srcAbs)), "assets");
    if (existsSync(compAssetsDir)) {
      cpSync(compAssetsDir, join(tmpDir, "assets"), { recursive: true });
    }

    const lintRaw = execFileSync("hyperframes", ["lint", tmpDir, "--json"], {
      encoding: "utf-8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    const lintRes = JSON.parse(lintRaw);

    const checkOut = execFileSync("hyperframes", ["check", tmpDir, "--json"], {
      encoding: "utf-8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    const jsonStart = checkOut.indexOf("{");
    const checkRes = JSON.parse(jsonStart >= 0 ? checkOut.slice(jsonStart) : checkOut);

    let demoCaptured = null;
    if (renderDemos) {
      const snapDir = join(tmpDir, "snaps");
      const snapAt = item.demo?.captureAt ? String(item.demo.captureAt) : demoAt;
      execFileSync(
        "hyperframes",
        ["snapshot", tmpDir, "--at", snapAt, "--no-end", "--output", snapDir, "--json"],
        { encoding: "utf-8", stdio: ["ignore", "pipe", "pipe"] },
      );
      const demoAbs = join(LIBRARY_ROOT, item.demo.path);
      mkdirSync(dirname(demoAbs), { recursive: true });
      const firstPng = execFileSync("ls", [snapDir], { encoding: "utf-8" })
        .split("\n")
        .find((f) => f.endsWith(".png"));
      if (firstPng) {
        cpSync(join(snapDir, firstPng), demoAbs);
        demoCaptured = item.demo.path;
      }
    }

    return {
      ok: lintRes.ok === true && checkRes.ok === true && lintRes.errorCount === 0,
      lintErrors: lintRes.errorCount,
      lintWarnings: lintRes.warningCount,
      layoutErrors: checkRes.layout?.errorCount ?? null,
      contrastPassed: `${checkRes.contrast?.passed ?? 0}/${checkRes.contrast?.checked ?? 0}`,
      craftErrors: checkRes.craft?.errorCount ?? null,
      runtimeErrors: checkRes.runtime?.errorCount ?? null,
      demoCaptured,
    };
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes("--help") || args.includes("-h")) {
    console.log(`validate-library.mjs — Validate CATALOG.json, metadata completeness, privacy, deduplication, and HyperFrames component tests

USAGE
  node library/scripts/validate-library.mjs [OPTIONS]

OPTIONS
  --id <id>             Validate/test only one component ID
  --test-components     Run real hyperframes lint + check in isolated harness for target components
  --render-demos        Capture demo/preview.png via hyperframes snapshot during component test
  --demo-at <sec>       Timestamp in seconds for demo capture (default: 1.5)
  --json                Output JSON report
  -h, --help            Show this help text
`);
    process.exit(0);
  }

  function getArg(flag) {
    const i = args.indexOf(flag);
    return i >= 0 && args[i + 1] ? args[i + 1] : null;
  }

  const jsonMode = args.includes("--json");
  const onlyId = getArg("--id");
  const testComponents = args.includes("--test-components");
  const renderDemos = args.includes("--render-demos");
  const demoAt = getArg("--demo-at") || "1.5";

  const errors = [];
  const warnings = [];

  if (!existsSync(CATALOG_PATH)) {
    errors.push("Missing library/CATALOG.json");
  } else {
    const catalog = JSON.parse(readFileSync(CATALOG_PATH, "utf-8"));
    const catSlugs = (catalog.categories || []).map((c) => c.slug);
    for (const reqCat of OFFICIAL_CATEGORIES) {
      if (!catSlugs.includes(reqCat)) {
        errors.push(`CATALOG.json missing official category: ${reqCat}`);
      }
      if (!existsSync(join(LIBRARY_ROOT, "categories", reqCat))) {
        errors.push(`Missing directory: library/categories/${reqCat}`);
      }
    }

    const dupOut = execFileSync("node", [join(__dirname, "check-duplicates.mjs"), "--json"], {
      encoding: "utf-8",
    });
    const dupRes = JSON.parse(dupOut);
    if (!dupRes.ok) {
      errors.push(`Duplicate check failed: ${JSON.stringify(dupRes.duplicates)}`);
    }
    for (const w of dupRes.warnings || []) warnings.push(w);

    const componentTests = [];
    const items = onlyId
      ? (catalog.items || []).filter((i) => i.id === onlyId)
      : catalog.items || [];

    if (onlyId && items.length === 0) {
      errors.push(`Component '${onlyId}' not found in CATALOG.json`);
    }

    for (const item of items) {
      for (const field of REQUIRED_FIELDS) {
        if (item[field] === undefined || item[field] === null || item[field] === "") {
          errors.push(`[${item.id}] Missing required metadata field: ${field}`);
        }
      }
      if (!OFFICIAL_CATEGORIES.includes(item.category)) {
        errors.push(`[${item.id}] Invalid category '${item.category}'`);
      }
      if (!VALID_STATES.has(item.validationStatus)) {
        errors.push(`[${item.id}] Invalid validationStatus '${item.validationStatus}'`);
      }
      if (!SEMVER_RE.test(item.version || "")) {
        errors.push(`[${item.id}] Invalid SemVer version '${item.version}'`);
      }
      if (!Array.isArray(item.tags) || item.tags.length === 0) {
        errors.push(`[${item.id}] Must have at least one tag`);
      }
      if (!Array.isArray(item.parameters) || item.parameters.length === 0) {
        errors.push(`[${item.id}] Must declare customizable parameters`);
      }
      if (!Array.isArray(item.dependencies) || item.dependencies.length === 0) {
        errors.push(`[${item.id}] Must declare dependencies`);
      }

      const compDir = join(LIBRARY_ROOT, "categories", item.category, item.id);
      const manifestPath = join(compDir, "component.json");
      if (!existsSync(manifestPath)) {
        errors.push(`[${item.id}] Missing component.json at ${manifestPath}`);
      } else {
        const manifest = JSON.parse(readFileSync(manifestPath, "utf-8"));
        if (manifest.id !== item.id || manifest.version !== item.version || manifest.validationStatus !== item.validationStatus) {
          errors.push(`[${item.id}] component.json out of sync with CATALOG.json`);
        }
      }

      const srcAbs = join(LIBRARY_ROOT, item.source || "");
      const implAbs = join(LIBRARY_ROOT, item.implementation || "");
      const exAbs = join(LIBRARY_ROOT, item.example || "");
      const demoRel = typeof item.demo === "string" ? item.demo : item.demo?.path;
      const demoAbs = join(LIBRARY_ROOT, demoRel || "");

      if (!existsSync(srcAbs)) errors.push(`[${item.id}] Missing source file: ${item.source}`);
      if (!existsSync(implAbs)) errors.push(`[${item.id}] Missing implementation doc: ${item.implementation}`);
      if (!existsSync(exAbs)) errors.push(`[${item.id}] Missing example file: ${item.example}`);

      for (const checkPath of [srcAbs, implAbs, exAbs, manifestPath]) {
        if (!existsSync(checkPath)) continue;
        const content = readFileSync(checkPath, "utf-8");
        for (const re of PRIVACY_PATTERNS) {
          if (re.test(content)) {
            errors.push(`[${item.id}] Privacy/secret pattern matched in ${basename(checkPath)}`);
          }
        }
      }

      if (existsSync(srcAbs) && item.sourceHash) {
        const actualHash = sourceFingerprint(readFileSync(srcAbs, "utf-8")).hash;
        if (actualHash !== item.sourceHash) {
          warnings.push(`[${item.id}] sourceHash mismatch (code edited without re-validating)`);
        }
      }

      if (testComponents && existsSync(srcAbs) && existsSync(exAbs)) {
        const tRes = testComponentInHarness(item, renderDemos, demoAt);
        componentTests.push({ id: item.id, ...tRes });
        if (!tRes.ok) {
          errors.push(`[${item.id}] HyperFrames harness check failed: ${JSON.stringify(tRes)}`);
        }
      }

      if ((item.validationStatus === "validado" || item.validationStatus === "aprovado") && (!demoRel || !existsSync(demoAbs) || statSync(demoAbs).size === 0)) {
        errors.push(`[${item.id}] Status '${item.validationStatus}' requires non-empty visual demo at ${demoRel}`);
      }
    }

    const report = {
      ok: errors.length === 0,
      catalogVersion: catalog.version,
      categoriesCount: catSlugs.length,
      itemsChecked: items.length,
      componentTests,
      errors,
      warnings,
    };

    if (jsonMode) {
      console.log(JSON.stringify(report, null, 2));
    } else {
      console.log(`Library Validation: ${report.ok ? "PASSED" : "FAILED"}`);
      console.log(`  Categories: ${report.categoriesCount}/18 | Components checked: ${report.itemsChecked}`);
      if (componentTests.length) {
        for (const t of componentTests) {
          console.log(`  - ${t.id}: ok=${t.ok} lintErr=${t.lintErrors} contrast=${t.contrastPassed} demo=${t.demoCaptured || "existing"}`);
        }
      }
      if (warnings.length) console.log("  Warnings:", warnings);
      if (errors.length) console.error("  Errors:", errors);
    }

    process.exit(report.ok ? 0 : 1);
  }

  if (jsonMode) console.log(JSON.stringify({ ok: false, errors, warnings }, null, 2));
  else console.error("Errors:", errors);
  process.exit(1);
}

if (resolve(process.argv[1] || "") === resolve(fileURLToPath(import.meta.url))) {
  main();
}
