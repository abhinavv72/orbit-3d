#!/usr/bin/env bash
# Replaces the old GitHub Pages site with pages that forward to the new address.
# Undo: git -C .pages revert HEAD, then push.
set -euo pipefail
cd "$(dirname "$0")/.."
NEW=https://abhinavsrivastava.pages.dev
SITE=.pages
page() { # file, path on the new site
  mkdir -p "$(dirname "$SITE/$1")"
  cat > "$SITE/$1" <<H
<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Abhinav Srivastava | Full Stack &amp; AI Engineer</title>
<link rel="canonical" href="$NEW$2">
<meta http-equiv="refresh" content="0; url=$NEW$2">
<script>location.replace("$NEW$2" + location.search + location.hash)</script>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#050911;color:#fff;font:18px system-ui}a{color:#ffb86b}</style>
</head><body><p>My portfolio has moved to <a href="$NEW$2">abhinavsrivastava.pages.dev</a></p></body></html>
H
}
find $SITE -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
page index.html /
page 404.html /
page profile.html /profile
page resume.html /resume
cp LICENSE $SITE/LICENSE
cp public/Abhinav_Srivastava_Resume.pdf $SITE/   # links already sent to people keep working
touch $SITE/.nojekyll
git -C $SITE add -A
git -C $SITE commit -q -m "Forward to the new address"
git -C $SITE -c credential.helper= -c credential.helper='!gh auth git-credential' push -q origin main
