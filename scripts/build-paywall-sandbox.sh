#!/usr/bin/env bash
# Build the paywall sandbox (api/docs/paywall-sandbox.md): the site with the
# free Camping counselor guide locked, as if it were a paid one. No text of a
# paid guide is in it, so anyone may open it with Stripe's test card.
#
#   scripts/build-paywall-sandbox.sh <out>
#
#   <out>/site     the static site, for Firebase Hosting. It has no Camping
#                  counselor pages, so Hosting asks the API for them.
#   <out>/guides   the locked guide, for the API's GUIDES_DIR
#
# It works in a copy, so this checkout never loses a file.
set -euo pipefail

out=$(realpath -m "${1:?output folder required}")
root=$(git -C "$(dirname "$0")" rev-parse --show-toplevel)
badge=camping

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir -p "$work/mbu" "$work/private/guides/$badge"
(cd "$root" && git ls-files -z hugo scripts package.json api/internal/guidepass/prices.json | xargs -0 cp --parents -t "$work/mbu")
ln -s "$root/node_modules" "$work/mbu/node_modules"
mv "$work/mbu/hugo/content/merit-badges/$badge/counselor" "$work/private/guides/$badge/counselor"
echo "$badge" >"$work/private/released.txt"
echo "[\"$badge\"]" >"$work/mbu/hugo/data/released-guides.json"

rm -rf "$out"
mkdir -p "$out"
cd "$work/mbu"
# scripts/guides-dir.sh asks git where the checkout is.
git init --quiet
MBU_GUIDES_DIR="$work/private" bun scripts/build-paid-guides.ts --out "$out/guides"

# Clarity and Pirsch count visits to the real site only.
cat >"$work/sandbox.toml" <<'TOML'
[params.analytics]
clarity_id = ""
pirsch_code = ""
TOML
bun run build:changes
cd hugo
"${HUGO:-hugo}" --config "hugo.toml,$work/sandbox.toml" --minify --quiet --destination "$out/site"

if [[ -e $out/site/merit-badges/$badge/counselor ]]; then
  echo "The static site still has the $badge counselor guide" >&2
  exit 1
fi
