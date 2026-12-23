#!/usr/bin/env bash
# Dev server for the counselor guides, the paid ones included.
#
#   scripts/guides-dev.sh [port] [badge]   default 1315, every guide
#
# With a badge, only that paid guide is mounted: it builds faster, and an
# error in another half-written guide can't turn its pages into 500s.
#
# Mounts the private repo's guides/ into the site's content with a second
# config file kept outside this repo, so no paid text is written here. Only
# the counselor pages are rendered; links to other pages are 404s.
set -euo pipefail

root=$(git rev-parse --show-toplevel)
guides="$("$root/scripts/guides-dir.sh")/guides"
port=${1:-1315}
badge=${2:-}
if [[ -n $badge && ! -d $guides/$badge ]]; then
  echo "no paid guide at $guides/$badge" >&2
  exit 1
fi
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

{
  # Naming one mount replaces Hugo's defaults, so name them all.
  for dir in content data layouts assets static; do
    printf '[[module.mounts]]\nsource = "%s"\ntarget = "%s"\n' "$dir" "$dir"
  done
  printf '[[module.mounts]]\nsource = "%s"\ntarget = "content/merit-badges%s"\n' "$guides${badge:+/$badge}" "${badge:+/$badge}"
  printf '[[module.imports]]\npath = "github.com/markgoho/uni-theme"\n'
  printf '[[segments.counselors.includes]]\npath = "{/counselors,/counselors/**,/merit-badges/*/counselor,/merit-badges/*/counselor/**}"\n'
} >"$tmp/guides.toml"

cd "$root/hugo"
hugo server --config "hugo.toml,$tmp/guides.toml" --renderSegments counselors \
  --bind 0.0.0.0 --baseURL "http://localhost:$port/" --port "$port" --disableFastRender --renderToMemory
