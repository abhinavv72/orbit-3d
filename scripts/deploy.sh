#!/usr/bin/env bash
# OLD: the site now lives on Cloudflare Pages (see pack-cloudflare.sh). Running this replaces the forwarding pages.
# Publishes ./out to GitHub Pages. Build first:
#   PAGES=1 node node_modules/next/dist/bin/next build
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f out/index.html ] || { echo "Build first"; exit 1; }
SITE=.pages
REPO=https://github.com/abhinavv72/abhinavv72.github.io.git
[ -d $SITE/.git ] || { mkdir -p $SITE; git -C $SITE init -q -b main; git -C $SITE remote add origin $REPO; }
git -C $SITE config user.name "Abhinav Srivastava"
git -C $SITE config user.email "98042083+abhinavv72@users.noreply.github.com"
git -C $SITE config core.autocrlf false
git -C $SITE config core.fsmonitor false
find $SITE -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -r out/. $SITE/
rm -f $SITE/assets/nav-link-previews/*.png
# On Windows the export writes __next.page/__PAGE__.txt, but the site asks for __next.page.__PAGE__.txt
find $SITE -type d -name '__next.*' | while read -r d; do
  for f in "$d"/*.txt; do mv "$f" "$d.$(basename "$f")"; done
  rmdir "$d"
done
cp LICENSE $SITE/LICENSE
touch $SITE/.nojekyll
git -C $SITE add -A
git -C $SITE diff --cached --quiet || git -C $SITE commit -q -m "${1:-Update site}"
git -C $SITE -c credential.helper= -c credential.helper='!gh auth git-credential' push -q origin main
