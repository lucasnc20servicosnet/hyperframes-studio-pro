#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log(`studio-preflight.mjs — HyperFrames Studio Pro environment & policy preflight

USAGE
  node scripts/studio-preflight.mjs [--project <dir>] [--json] [--help]

OPTIONS
  --project <dir>   Project directory to inspect (default: current directory)
  --json            Print structured JSON report
  -h, --help        Show this help text
`);
  process.exit(0);
}

const jsonMode = args.includes("--json");
const projectIdx = args.indexOf("--project");
const projectDir = resolve(projectIdx >= 0 && args[projectIdx + 1] ? args[projectIdx + 1] : process.cwd());

function cmdVersion(cmd, cmdArgs = ["--version"]) {
  try {
    return execFileSync(cmd, cmdArgs, { encoding: "utf-8", stdio: ["ignore", "pipe", "pipe"] })
      .trim()
      .split("\n")[0];
  } catch {
    return null;
  }
}

function scanForForbiddenAdobe(dir, depth = 0, hits = []) {
  if (depth > 4 || !existsSync(dir)) return hits;
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".git" || entry === ".cache") continue;
    const full = join(dir, entry);
    let st;
    try {
      st = statSync(full);
    } catch {
      continue;
    }
    if (st.isDirectory()) {
      scanForForbiddenAdobe(full, depth + 1, hits);
    } else if (/\.(prproj|aep|aepx)$/i.test(entry)) {
      hits.push(full);
    }
  }
  return hits;
}

function findOfficialHyperframesSkill() {
  const candidates = [
    join(projectDir, ".agents/skills/hyperframes/SKILL.md"),
    join(process.cwd(), ".agents/skills/hyperframes/SKILL.md"),
    join(homedir(), ".agents/skills/hyperframes/SKILL.md"),
    join(homedir(), ".claude/skills/hyperframes/SKILL.md"),
  ];
  return candidates.find((p) => existsSync(p)) || null;
}

function findCreativeLibrary() {
  const candidates = [
    join(projectDir, "library/CATALOG.json"),
    join(process.cwd(), "library/CATALOG.json"),
    join(homedir(), "lucasnc20servicosnet/hyperframes-studio-pro/library/CATALOG.json"),
    join(projectDir, "library/catalog.json"),
  ];
  return candidates.find((p) => existsSync(p)) || null;
}

const paidEnvVars = ["HEYGEN_API_KEY", "ELEVENLABS_API_KEY", "OPENAI_API_KEY", "GEMINI_API_KEY", "ANTHROPIC_API_KEY"]
  .filter((k) => Boolean(process.env[k]?.trim()));

const adobeArtifacts = scanForForbiddenAdobe(projectDir);
const hasDri = existsSync("/dev/dri");

const report = {
  ok: true,
  projectDir,
  tools: {
    node: process.version,
    hyperframes: cmdVersion("hyperframes"),
    ffmpeg: cmdVersion("ffmpeg", ["-version"]),
    ffprobe: cmdVersion("ffprobe", ["-version"]),
    chrome: cmdVersion("hyperframes", ["browser", "path"]),
  },
  officialHyperframesSkill: findOfficialHyperframesSkill(),
  creativeLibraryCatalog: findCreativeLibrary(),
  policy: {
    adobeArtifactsFound: adobeArtifacts,
    paidEnvVarsSet: paidEnvVars,
    clean: adobeArtifacts.length === 0,
  },
  remoteLimits: {
    hardwareGpuPresent: hasDri,
    webglNote: hasDri ? "Hardware DRI detected" : "No /dev/dri — WebGL uses SwiftShader software Vulkan; WebGPU unavailable",
  },
};

if (!report.tools.hyperframes || !report.tools.ffmpeg || !report.tools.ffprobe || !report.policy.clean) {
  report.ok = false;
}

if (jsonMode) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log("HyperFrames Studio Pro Preflight:", report.ok ? "OK" : "ISSUES FOUND");
  console.log("  HyperFrames CLI:", report.tools.hyperframes || "MISSING");
  console.log("  FFmpeg:", report.tools.ffmpeg || "MISSING");
  console.log("  Official /hyperframes skill:", report.officialHyperframesSkill || "NOT FOUND LOCALLY");
  console.log("  Private Library catalog:", report.creativeLibraryCatalog || "NOT IN WORKSPACE");
  console.log("  Hardware GPU:", report.remoteLimits.webglNote);
  if (adobeArtifacts.length) console.log("  WARNING Adobe artifacts:", adobeArtifacts);
}

process.exit(report.ok ? 0 : 1);
