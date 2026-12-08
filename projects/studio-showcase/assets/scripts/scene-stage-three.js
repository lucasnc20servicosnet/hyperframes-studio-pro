import * as THREE from "../vendor/three/three.module.js";

const root = document.querySelector('[data-composition-id="scene-stage"]');
const canvas = root.querySelector("#three-stage");

window.__hf = window.__hf || {};
window.__hf.buildReady = window.__hf.buildReady || {};

const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true,
  preserveDrawingBuffer: true,
});
renderer.setSize(800, 800, false);
renderer.setPixelRatio(1);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
camera.position.set(0, 0, 6.2);

const keyLight = new THREE.DirectionalLight(0x7dd3fc, 2.8);
keyLight.position.set(3, 4, 5);
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0xfbbf24, 2.2);
rimLight.position.set(-4, -2, 3);
scene.add(rimLight);

scene.add(new THREE.AmbientLight(0x334155, 1.3));

const group = new THREE.Group();
scene.add(group);

const coreMesh = new THREE.Mesh(
  new THREE.IcosahedronGeometry(0.95, 1),
  new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    metalness: 0.72,
    roughness: 0.22,
    flatShading: true,
  }),
);
group.add(coreMesh);

const wireCore = new THREE.Mesh(
  new THREE.IcosahedronGeometry(1.03, 1),
  new THREE.MeshBasicMaterial({
    color: 0xe0f2fe,
    wireframe: true,
    transparent: true,
    opacity: 0.55,
  }),
);
group.add(wireCore);

const ringA = new THREE.Mesh(
  new THREE.TorusGeometry(1.52, 0.042, 16, 72),
  new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    metalness: 0.6,
    roughness: 0.25,
  }),
);
group.add(ringA);

const ringB = new THREE.Mesh(
  new THREE.TorusGeometry(1.78, 0.032, 16, 72),
  new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    metalness: 0.5,
    roughness: 0.3,
  }),
);
group.add(ringB);

function renderAt(localTime) {
  const t = Math.max(0, Math.min(3.6, localTime));
  const enter = Math.min(1, t / 0.8);
  const exit = t > 3.15 ? Math.max(0, 1 - (t - 3.15) / 0.4) : 1;
  const scale = (0.35 + 0.65 * (1 - Math.pow(1 - enter, 3))) * exit;

  group.scale.setScalar(scale);
  coreMesh.rotation.set(t * 0.65, t * 1.15, t * 0.25);
  wireCore.rotation.set(-t * 0.4, t * 0.9, 0);
  ringA.rotation.set(Math.PI * 0.32 + t * 0.85, t * 0.55, 0.2);
  ringB.rotation.set(-Math.PI * 0.28 + t * 0.4, -t * 0.95, 0.6);

  renderer.render(scene, camera);
}

window.__hf.buildReady["scene-stage-three"] = (async () => {
  await renderer.compileAsync(scene, camera);
  renderAt(0);
  const gl = renderer.getContext();
  const px = new Uint8Array(4);
  gl.readPixels(400, 400, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
})();

window.addEventListener("hf-seek", (e) => {
  const globalTime = Number(e?.detail?.time ?? 0);
  const localTime = globalTime >= 3.0 ? globalTime - 3.0 : globalTime;
  renderAt(localTime);
});
