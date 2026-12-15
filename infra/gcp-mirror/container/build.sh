#!/usr/bin/env bash
# Build the portfolio container with Cloud Build and print the image reference.
# Usage: PROJECT_ID=your-project-id ./build.sh
set -euo pipefail

: "${PROJECT_ID:?set PROJECT_ID}"
REGION="${REGION:-us-central1}"
TAG="${TAG:-$(date +%Y%m%d-%H%M%S)}"

HERE="$(cd "$(dirname "$0")" && pwd)"
CTX="$(mktemp -d)"
trap 'rm -rf "$CTX"' EXIT

REPO="$(cd "$HERE/../../.." && pwd)"
# Keep this list identical to PUBLISH in deploy/pull-deploy.sh so the mirror matches production.
PUBLISH=(index.html robots.txt sitemap.xml assets content brand)

cp "$HERE/Dockerfile" "$HERE/nginx.conf" "$CTX/"
mkdir "$CTX/site"
for item in "${PUBLISH[@]}"; do cp -r "$REPO/$item" "$CTX/site/"; done
test -f "$CTX/site/index.html" || { echo "index.html missing from build context" >&2; exit 1; }

IMAGE="${REGION}-docker.pkg.dev/${PROJECT_ID}/portfolio/site:${TAG}"
gcloud builds submit "$CTX" --project "$PROJECT_ID" --tag "$IMAGE"
echo "IMAGE=$IMAGE"
