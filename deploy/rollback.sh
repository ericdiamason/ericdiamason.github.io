#!/usr/bin/env bash
# Point the live site at the previous release. Run on the server.
set -euo pipefail
BASE="${BASE:-/var/www/portfolio}"
CUR="$(basename "$(readlink -f "$BASE/current")")"
PREV="$(find "$BASE/releases" -mindepth 1 -maxdepth 1 -type d -printf '%T@ %f\n' | sort -rn | cut -d' ' -f2- | grep -vx "$CUR" | head -n1 || true)"
if [ -z "$PREV" ]; then echo "no earlier release to roll back to" >&2; exit 1; fi
ln -sfn "$BASE/releases/$PREV" "$BASE/current.new"
mv -Tf "$BASE/current.new" "$BASE/current"
echo "rolled back: $CUR -> $PREV"
