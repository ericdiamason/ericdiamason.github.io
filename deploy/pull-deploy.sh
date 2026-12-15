#!/usr/bin/env bash
# Pull-based release for a hardened static web host.
#
# Runs ON THE SERVER on a timer. It needs no inbound access from CI and no secrets:
# the repository is public, so it only fetches. Each release is an immutable
# directory; publishing is an atomic symlink switch; a failed smoke test rolls back.
#
# Layout:  $BASE/releases/<commit>/   one directory per release
#          $BASE/current -> releases/<commit>   what nginx serves
set -euo pipefail

REPO_URL="${REPO_URL:-https://github.com/ericdiamason/ericdiamason.github.io.git}"
BRANCH="${BRANCH:-main}"
BASE="${BASE:-/var/www/portfolio}"
KEEP="${KEEP:-5}"
SMOKE_CMD="${SMOKE_CMD:-curl -fsS -H 'Host: ericdiamason.tech' http://127.0.0.1/ | grep -q '<title>'}"
# Only these paths are ever published. Scripts, CI and notes never reach the web root.
PUBLISH=(index.html robots.txt sitemap.xml assets content brand)

SRC="$BASE/.src"
mkdir -p "$BASE/releases"

if [ -d "$SRC/.git" ]; then
  git -C "$SRC" fetch --quiet origin "$BRANCH"
else
  git clone --quiet --no-checkout "$REPO_URL" "$SRC"
  git -C "$SRC" fetch --quiet origin "$BRANCH"
fi

NEW="$(git -C "$SRC" rev-parse "origin/$BRANCH")"
ID="${NEW:0:12}"
CUR=""
if [ -L "$BASE/current" ]; then CUR="$(basename "$(readlink -f "$BASE/current")")"; fi
if [ "$CUR" = "$ID" ]; then echo "up to date: $ID"; exit 0; fi
if [ -e "$BASE/failed/$ID" ]; then echo "skipping $ID: it failed its smoke test earlier; push a fix"; exit 0; fi

REL="$BASE/releases/$ID"
rm -rf "$REL.tmp"
mkdir -p "$REL.tmp"
git -C "$SRC" archive "$NEW" "${PUBLISH[@]}" | tar -x -C "$REL.tmp"
test -f "$REL.tmp/index.html" || { echo "release has no index.html; aborting" >&2; exit 1; }
rm -rf "$REL"
mv "$REL.tmp" "$REL"

PREV=""
if [ -L "$BASE/current" ]; then PREV="$(readlink -f "$BASE/current")"; fi
ln -sfn "$REL" "$BASE/current.new"
mv -Tf "$BASE/current.new" "$BASE/current"

if ! bash -c "$SMOKE_CMD"; then
  echo "smoke test failed for $ID" >&2
  if [ -n "$PREV" ]; then
    ln -sfn "$PREV" "$BASE/current.new"
    mv -Tf "$BASE/current.new" "$BASE/current"
    echo "rolled back to $(basename "$PREV")" >&2
  fi
  mkdir -p "$BASE/failed"
  touch "$BASE/failed/$ID"
  rm -rf "$REL"
  exit 1
fi

echo "published $ID (was ${CUR:-none})"
# Keep the newest releases; the live one is always the newest by construction.
find "$BASE/releases" -mindepth 1 -maxdepth 1 -type d -printf '%T@ %p\n' | sort -rn | tail -n +"$((KEEP + 1))" | cut -d' ' -f2- | xargs -r rm -rf
