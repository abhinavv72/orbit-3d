#!/usr/bin/env bash
# Packs ./out into portfolio.zip for Cloudflare Pages (project "abhinavsrivastava", Create deployment > upload zip).
# Build first: PAGES=1 node node_modules/next/dist/bin/next build
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f out/index.html ] || { echo "Build first"; exit 1; }
rm -rf .cf portfolio.zip; cp -r out .cf; cp LICENSE .cf/; rm -f .cf/assets/nav-link-previews/*.png
# On Windows the export writes __next.page/__PAGE__.txt, but the site asks for __next.page.__PAGE__.txt
find .cf -type d -name '__next.*' | while read -r d; do for f in "$d"/*.txt; do mv "$f" "$d.$(basename "$f")"; done; rmdir "$d"; done
python -c "import shutil; shutil.make_archive('portfolio','zip','.cf')"
rm -rf .cf; ls -l portfolio.zip
