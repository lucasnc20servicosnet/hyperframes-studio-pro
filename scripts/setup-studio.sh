#!/usr/bin/env bash
set -euo pipefail

# HyperFrames Studio Pro — Idempotent Remote Environment Setup
# Target: Antigravity Remote Agents (Ubuntu 24.04 x86_64)

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
HYPERFRAMES_VERSION="0.10.23"
FFMPEG_VERSION_TAG="n8.0.1-66-g27b8d1a017"
FFMPEG_URL="https://github.com/BtbN/FFmpeg-Builds/releases/download/autobuild-2026-02-28-12-59/ffmpeg-n8.0.1-66-g27b8d1a017-linux64-gpl-8.0.tar.xz"
FFMPEG_SHA256="26d2ecd0cefba99f9d1ea92252a3a4f743a58df4c1c3cf9f8bbaaa40b1fca5b0"

export DEBIAN_FRONTEND=noninteractive

echo "[setup-studio] 1/8 Configuring non-interactive shell PATH..."
if [ -f "${HOME}/.bashrc" ]; then
  sed -i '/case \$- in/,/esac/d' "${HOME}/.bashrc" 2>/dev/null || true
  grep -qxF 'export PATH="/usr/local/bin:/opt/nvm/current/bin:/opt/pyenv/shims:/opt/pyenv/bin:$PATH"' "${HOME}/.bashrc" \
    || echo 'export PATH="/usr/local/bin:/opt/nvm/current/bin:/opt/pyenv/shims:/opt/pyenv/bin:$PATH"' >> "${HOME}/.bashrc"
fi
export PATH="/usr/local/bin:/opt/nvm/current/bin:/opt/pyenv/shims:/opt/pyenv/bin:${PATH}"

echo "[setup-studio] 2/8 Verifying Node.js >= 22.19.0..."
if ! command -v node >/dev/null 2>&1; then
  echo "ERROR: Node.js is not installed." >&2
  exit 1
fi
NODE_VER="$(node -p 'process.versions.node')"
NODE_MAJOR="$(node -p 'Number(process.versions.node.split(".")[0])')"
NODE_MINOR="$(node -p 'Number(process.versions.node.split(".")[1])')"
if [ "${NODE_MAJOR}" -lt 22 ] || { [ "${NODE_MAJOR}" -eq 22 ] && [ "${NODE_MINOR}" -lt 19 ]; }; then
  echo "ERROR: Node.js >= 22.19.0 required (found ${NODE_VER})." >&2
  exit 1
fi
echo "[setup-studio] Node.js v${NODE_VER} OK"

echo "[setup-studio] 3/8 Ensuring system browser, WebGL, font, and audio libraries..."
APT_PACKAGES=(
  ca-certificates curl xz-utils unzip jq
  libgbm1 libnss3 libatk-bridge2.0-0t64 libdrm2 libxcomposite1 libxdamage1
  libxrandr2 libcups2t64 libasound2t64 libpangocairo-1.0-0 libxshmfence1 libgtk-3-0t64
  libegl1 libgl1 libgl1-mesa-dri libvulkan1 mesa-vulkan-drivers mesa-utils
  libsndfile1
  fonts-liberation fonts-noto-color-emoji fonts-noto-cjk fonts-noto-core
  fonts-noto-extra fonts-noto-ui-core fonts-freefont-ttf fonts-dejavu-core fontconfig
)
MISSING_PKGS=()
for pkg in "${APT_PACKAGES[@]}"; do
  if ! dpkg -s "${pkg}" >/dev/null 2>&1; then
    MISSING_PKGS+=("${pkg}")
  fi
done
if [ "${#MISSING_PKGS[@]}" -gt 0 ]; then
  sudo DEBIAN_FRONTEND=noninteractive apt-get update -qq
  sudo DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends "${MISSING_PKGS[@]}"
  sudo fc-cache -f
else
  echo "[setup-studio] All apt render packages already installed."
fi

echo "[setup-studio] 4/8 Ensuring FFmpeg & FFprobe 8.0.1 (HyperFrames tested build)..."
NEED_FFMPEG=0
if ! command -v ffmpeg >/dev/null 2>&1 || ! command -v ffprobe >/dev/null 2>&1; then
  NEED_FFMPEG=1
elif ! ffmpeg -version 2>/dev/null | head -n1 | grep -qF "${FFMPEG_VERSION_TAG}"; then
  NEED_FFMPEG=1
fi
if [ "${NEED_FFMPEG}" -eq 1 ]; then
  TMP_FF="$(mktemp -d)"
  curl -fsSL -o "${TMP_FF}/ffmpeg.tar.xz" "${FFMPEG_URL}"
  echo "${FFMPEG_SHA256}  ${TMP_FF}/ffmpeg.tar.xz" | sha256sum -c -
  sudo tar -xJf "${TMP_FF}/ffmpeg.tar.xz" -C /usr/local/bin --strip-components=2 --wildcards '*/bin/ffmpeg' '*/bin/ffprobe'
  sudo chmod 0755 /usr/local/bin/ffmpeg /usr/local/bin/ffprobe
  rm -rf "${TMP_FF}"
fi
ffmpeg -version | head -n1
ffprobe -version | head -n1

echo "[setup-studio] 5/8 Configuring npm allow-scripts & HyperFrames CLI v${HYPERFRAMES_VERSION}..."
npm config set allow-scripts=esbuild,sharp --location=user
CURRENT_HF=""
if command -v hyperframes >/dev/null 2>&1; then
  CURRENT_HF="$(hyperframes --version 2>/dev/null | tail -n1 || true)"
fi
if [ "${CURRENT_HF}" != "${HYPERFRAMES_VERSION}" ]; then
  npm install -g "hyperframes@${HYPERFRAMES_VERSION}" "sharp@0.35.6" --no-audit --no-fund
fi
hyperframes browser ensure

echo "[setup-studio] 6/8 Ensuring Python audio/TTS/media dependencies..."
if ! python3 -c "import importlib.util, sys; mods=['kokoro_onnx','soundfile','numpy','scipy','torch','transformers']; sys.exit(0 if all(importlib.util.find_spec(m) for m in mods) else 1)" 2>/dev/null; then
  pip3 install --no-input kokoro-onnx soundfile numpy scipy
  pip3 install --no-input --index-url https://download.pytorch.org/whl/cpu torch
  pip3 install --no-input transformers
else
  echo "[setup-studio] Python audio/TTS/media modules already installed."
fi

echo "[setup-studio] 7/8 Installing pinned studio npm packages and syncing browser vendors..."
cd "${REPO_ROOT}"
if [ -f "package-lock.json" ]; then
  npm ci --no-audit --no-fund
else
  npm install --no-audit --no-fund
fi
bash "${REPO_ROOT}/scripts/sync-vendor-libs.sh"

echo "[setup-studio] 8/8 Verifying HyperFrames doctor and .agents/skills..."
hyperframes doctor --json | jq '{ok, warnings}'
hyperframes skills check --json | jq '{location, scope, summary, updateAvailable}'
