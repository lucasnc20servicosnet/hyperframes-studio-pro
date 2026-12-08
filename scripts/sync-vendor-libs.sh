#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VENDOR_DIR="${REPO_ROOT}/projects/studio-showcase/assets/vendor"

mkdir -p \
  "${VENDOR_DIR}/gsap" \
  "${VENDOR_DIR}/three" \
  "${VENDOR_DIR}/animejs" \
  "${VENDOR_DIR}/lottie-web" \
  "${VENDOR_DIR}/dotlottie-web" \
  "${VENDOR_DIR}/d3"

cp -f "${REPO_ROOT}/node_modules/gsap/dist/gsap.min.js" "${VENDOR_DIR}/gsap/"
cp -f "${REPO_ROOT}/node_modules/gsap/dist/CustomEase.min.js" "${VENDOR_DIR}/gsap/"
cp -f "${REPO_ROOT}/node_modules/gsap/dist/MotionPathPlugin.min.js" "${VENDOR_DIR}/gsap/"

cp -f "${REPO_ROOT}/node_modules/three/build/three.module.js" "${VENDOR_DIR}/three/"
cp -f "${REPO_ROOT}/node_modules/three/build/three.core.js" "${VENDOR_DIR}/three/"

cp -f "${REPO_ROOT}/node_modules/animejs/dist/bundles/anime.umd.min.js" "${VENDOR_DIR}/animejs/"
cp -f "${REPO_ROOT}/node_modules/animejs/dist/bundles/anime.esm.min.js" "${VENDOR_DIR}/animejs/"

cp -f "${REPO_ROOT}/node_modules/lottie-web/build/player/lottie.min.js" "${VENDOR_DIR}/lottie-web/"

cp -f "${REPO_ROOT}/node_modules/@lottiefiles/dotlottie-web/dist/index.js" "${VENDOR_DIR}/dotlottie-web/"
cp -f "${REPO_ROOT}/node_modules/@lottiefiles/dotlottie-web/dist/dotlottie-player.wasm" "${VENDOR_DIR}/dotlottie-web/"

cp -f "${REPO_ROOT}/node_modules/d3/dist/d3.min.js" "${VENDOR_DIR}/d3/"

echo "Synced vendor browser libraries into ${VENDOR_DIR}"
