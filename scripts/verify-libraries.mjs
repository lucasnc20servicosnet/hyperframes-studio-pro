import http from "node:http";
import { execFileSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, "..");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".wasm": "application/wasm",
  ".json": "application/json; charset=utf-8",
  ".css": "text/css; charset=utf-8",
};

function getChromePath() {
  return execFileSync("hyperframes", ["browser", "path"], { encoding: "utf-8" }).trim();
}

function loadPuppeteerCore() {
  const globalCliRoot = dirname(
    dirname(execFileSync("which", ["hyperframes"], { encoding: "utf-8" }).trim()),
  );
  const candidates = [
    join(REPO_ROOT, "node_modules/puppeteer-core"),
    "/opt/nvm/versions/node/v22.23.5/lib/node_modules/hyperframes/node_modules/puppeteer-core",
    join(globalCliRoot, "lib/node_modules/hyperframes/node_modules/puppeteer-core"),
  ];
  for (const candidate of candidates) {
    if (existsSync(candidate)) return require(candidate);
  }
  throw new Error("Could not locate puppeteer-core");
}

const TEST_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>HyperFrames Studio Library Verification</title>
  <script src="/node_modules/gsap/dist/gsap.min.js"></script>
  <script src="/node_modules/gsap/dist/CustomEase.min.js"></script>
  <script src="/node_modules/gsap/dist/MotionPathPlugin.min.js"></script>
  <script src="/node_modules/animejs/dist/bundles/anime.umd.min.js"></script>
  <script src="/node_modules/lottie-web/build/player/lottie.min.js"></script>
  <script src="/node_modules/d3/dist/d3.min.js"></script>
</head>
<body>
  <div id="gsap-box" style="width:100px;height:100px;background:#38bdf8;"></div>
  <div id="anime-box" style="width:100px;height:100px;background:#f43f5e;"></div>
  <div id="waapi-box" style="width:100px;height:100px;background:#a855f7;"></div>
  <div id="lottie-box" style="width:200px;height:200px;"></div>
  <canvas id="dotlottie-canvas" width="200" height="200"></canvas>
  <canvas id="webgl-canvas" width="256" height="256"></canvas>
  <svg id="svg-stage" width="256" height="256" viewBox="0 0 256 256">
    <defs>
      <mask id="reveal-mask">
        <rect x="0" y="0" width="256" height="256" fill="black"/>
        <circle id="mask-circle" cx="128" cy="128" r="80" fill="white"/>
      </mask>
    </defs>
    <g mask="url(#reveal-mask)">
      <path id="svg-path" d="M 20 128 Q 128 20 236 128" fill="none" stroke="#22c55e" stroke-width="10"/>
    </g>
    <g id="d3-group"></g>
  </svg>

  <script type="module">
    import * as THREE from "/node_modules/three/build/three.module.js";
    import { DotLottie } from "/node_modules/@lottiefiles/dotlottie-web/dist/index.js";

    const results = {};

    // 1. GSAP + plugins
    try {
      gsap.registerPlugin(CustomEase, MotionPathPlugin);
      const tl = gsap.timeline({ paused: true });
      tl.fromTo("#gsap-box", { x: 0, opacity: 0 }, { x: 200, opacity: 1, duration: 1, ease: "power2.out" }, 0);
      tl.seek(0.5);
      const transform = getComputedStyle(document.getElementById("gsap-box")).transform;
      results.gsap = { ok: transform !== "none" && typeof gsap.version === "string", version: gsap.version, transform };
    } catch (err) {
      results.gsap = { ok: false, error: String(err) };
    }

    // 2. Three.js + WebGL2
    try {
      const canvas = document.getElementById("webgl-canvas");
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
      renderer.setSize(256, 256, false);
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x090d16);
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.set(0, 0, 4);
      const light = new THREE.DirectionalLight(0xffffff, 2.2);
      light.position.set(2, 3, 4);
      scene.add(light);
      scene.add(new THREE.AmbientLight(0x404060, 1.0));
      const mesh = new THREE.Mesh(
        new THREE.TorusKnotGeometry(0.8, 0.25, 64, 16),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3, metalness: 0.6 })
      );
      mesh.rotation.set(0.5, 0.8, 0.2);
      scene.add(mesh);
      renderer.render(scene, camera);

      const gl = renderer.getContext();
      const px = new Uint8Array(4);
      gl.readPixels(128, 128, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      const dbg = gl.getExtension("WEBGL_debug_renderer_info");
      const glRenderer = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
      results.three = { ok: THREE.REVISION && (px[0] + px[1] + px[2] > 0), revision: THREE.REVISION, centerPixel: Array.from(px) };
      results.webgl = { ok: !!gl, renderer: glRenderer, isWebGL2: gl instanceof WebGL2RenderingContext };
    } catch (err) {
      results.three = { ok: false, error: String(err) };
      results.webgl = { ok: false, error: String(err) };
    }

    // 3. SVG + Mask + D3
    try {
      const path = document.getElementById("svg-path");
      const len = path.getTotalLength();
      path.style.strokeDasharray = String(len);
      path.style.strokeDashoffset = String(len * 0.25);

      const arc = d3.arc().innerRadius(30).outerRadius(48).startAngle(0).endAngle(Math.PI * 1.4);
      d3.select("#d3-group")
        .attr("transform", "translate(128,128)")
        .append("path")
        .attr("d", arc())
        .attr("fill", "#f59e0b");

      results.svg = { ok: len > 100 && document.getElementById("reveal-mask") !== null, pathLength: Math.round(len) };
      results.d3 = { ok: typeof d3.version === "string" && document.querySelector("#d3-group path") !== null, version: d3.version };
    } catch (err) {
      results.svg = { ok: false, error: String(err) };
      results.d3 = { ok: false, error: String(err) };
    }

    // 4. Lottie-web (Bodymovin SVG renderer)
    try {
      const minimalLottie = {
        v: "5.7.4",
        fr: 30,
        ip: 0,
        op: 30,
        w: 200,
        h: 200,
        nm: "VerifyLottie",
        ddd: 0,
        assets: [],
        layers: [{
          ddd: 0, ind: 1, ty: 4, nm: "Dot", sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            r: { a: 0, k: 0 },
            p: { a: 1, k: [{ t: 0, s: [40, 100, 0] }, { t: 30, s: [160, 100, 0] }] },
            a: { a: 0, k: [0, 0, 0] },
            s: { a: 0, k: [100, 100, 100] }
          },
          ao: 0,
          shapes: [{
            ty: "el", p: { a: 0, k: [0, 0] }, s: { a: 0, k: [40, 40] }, nm: "Ellipse"
          }, {
            ty: "fl", c: { a: 0, k: [0.22, 0.74, 0.97, 1] }, o: { a: 0, k: 100 }, nm: "Fill"
          }],
          ip: 0, op: 30, st: 0
        }]
      };
      const anim = lottie.loadAnimation({
        container: document.getElementById("lottie-box"),
        renderer: "svg",
        loop: false,
        autoplay: false,
        animationData: minimalLottie
      });
      anim.goToAndStop(15, true);
      const svgEl = document.querySelector("#lottie-box svg");
      results.lottieWeb = { ok: !!svgEl && anim.totalFrames === 30, totalFrames: anim.totalFrames, version: lottie.version || "5.13.0" };
    } catch (err) {
      results.lottieWeb = { ok: false, error: String(err) };
    }

    // 5. dotLottie WASM module availability
    try {
      const wasmUrl = "/node_modules/@lottiefiles/dotlottie-web/dist/dotlottie-player.wasm";
      DotLottie.setWasmUrl(wasmUrl);
      const wasmResp = await fetch(wasmUrl);
      const wasmBytes = await wasmResp.arrayBuffer();
      const magic = Array.from(new Uint8Array(wasmBytes.slice(0, 4)));
      results.dotLottie = {
        ok: typeof DotLottie === "function" && wasmResp.ok && magic[0] === 0x00 && magic[1] === 0x61,
        wasmSize: wasmBytes.byteLength
      };
    } catch (err) {
      results.dotLottie = { ok: false, error: String(err) };
    }

    // 6. Anime.js v4
    try {
      const tl = anime.createTimeline({ autoplay: false });
      tl.add("#anime-box", { translateX: [0, 180], duration: 1000, ease: "outQuad" }, 0);
      tl.seek(500);
      const rng = anime.createSeededRandom(42);
      const sample = rng();
      const transform = getComputedStyle(document.getElementById("anime-box")).transform;
      results.animejs = { ok: transform !== "none" && typeof sample === "number", transform, seededSample: sample };
    } catch (err) {
      results.animejs = { ok: false, error: String(err) };
    }

    // 7. WAAPI (native browser keyframes)
    try {
      const wa = document.getElementById("waapi-box").animate(
        [{ transform: "translateX(0px)" }, { transform: "translateX(150px)" }],
        { duration: 1000, fill: "both" }
      );
      wa.pause();
      wa.currentTime = 500;
      const transform = getComputedStyle(document.getElementById("waapi-box")).transform;
      results.waapi = { ok: transform !== "none", transform };
    } catch (err) {
      results.waapi = { ok: false, error: String(err) };
    }

    // 8. WebGPU probe (expected false on GPU-less SwiftShader VM)
    try {
      const adapter = navigator.gpu ? await navigator.gpu.requestAdapter() : null;
      results.webgpu = { available: !!adapter, note: navigator.gpu ? (adapter ? "adapter ready" : "no adapter") : "navigator.gpu missing in headless SwiftShader" };
    } catch (err) {
      results.webgpu = { available: false, note: String(err) };
    }

    window.__VERIFY_RESULTS__ = results;
  </script>
</body>
</html>`;

async function main() {
  const server = http.createServer((req, res) => {
    const urlPath = (req.url || "/").split("?")[0];
    if (urlPath === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(TEST_HTML);
      return;
    }
    const safeRel = urlPath.replace(/^\/+/, "");
    const absPath = resolve(REPO_ROOT, safeRel);
    if (!absPath.startsWith(REPO_ROOT) || !existsSync(absPath)) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    const ext = extname(absPath);
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(readFileSync(absPath));
  });

  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const port = server.address().port;
  const puppeteer = loadPuppeteerCore();
  const browser = await puppeteer.launch({
    executablePath: getChromePath(),
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });

  try {
    const page = await browser.newPage();
    page.on("pageerror", (err) => console.error("PAGEERROR:", err));
    await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: "networkidle0" });
    await page.waitForFunction(() => Boolean(window.__VERIFY_RESULTS__), { timeout: 10000 });
    const results = await page.evaluate(() => window.__VERIFY_RESULTS__);
    console.log(JSON.stringify(results, null, 2));

    const requiredKeys = ["gsap", "three", "webgl", "svg", "d3", "lottieWeb", "dotLottie", "animejs", "waapi"];
    const failed = requiredKeys.filter((k) => !results[k]?.ok);
    if (failed.length > 0) {
      console.error("FAILED LIBRARIES:", failed);
      process.exitCode = 1;
    }
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
