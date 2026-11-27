#!/usr/bin/env bash
set -euo pipefail

node -e "const v=process.versions.node.split('.').map(Number); if (v[0]<18 || (v[0]===18 && v[1]<3)) process.exit(1)"
echo "node: $(node --version)"
echo "npm: $(npm --version)"
echo "git: $(git --version)"
test -f package-lock.json && echo "lockfile: ada" || echo "lockfile: belum ada"
if command -v graphify >/dev/null 2>&1; then
  echo "graphify: ada"
else
  echo "graphify: ditunda sampai ada kode"
fi
echo "preflight: lulus"
