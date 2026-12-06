#!/usr/bin/env bash
# Build the zip the Chrome Web Store takes: extension/dist/yomu-extension-<version>.zip.
# The store refuses a manifest with a "key" (it assigns its own), so the zip
# leaves it out; the unpacked folder keeps it so its id stays fixed.
set -euo pipefail
cd "$(dirname "$0")"
grep -q "export const YOMU = 'https://yomu.neorgon.com/';" config.js \
  || { echo "config.js does not point at https://yomu.neorgon.com/" >&2; exit 1; }
version=$(node -p "require('./manifest.json').version")
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
cp -R manifest.json background.js config.js panel.html panel.css panel.js icons _locales "$stage/"
node -e "const f='$stage/manifest.json',fs=require('fs'),m=JSON.parse(fs.readFileSync(f));delete m.key;fs.writeFileSync(f,JSON.stringify(m,null,2)+'\n')"
mkdir -p dist
out="dist/yomu-extension-$version.zip"
rm -f "$out"
(cd "$stage" && zip -qrX - .) > "$out"
echo "$out"
