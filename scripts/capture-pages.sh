#!/usr/bin/env bash
# Screenshot a badge's counselor guide (and the /counselors/ hub) at desktop
# and phone width, cut into screen-sized tiles a model can read.
#
#   scripts/capture-pages.sh <badge> [base_url]
#
#   badge     e.g. personal-management
#   base_url  a running site, default http://localhost:1315 (bun run guides:dev)
#
# Needs ffmpeg and chrome-headless-shell (Playwright's, from
# `bunx playwright install chromium-headless-shell`, or set CHROME). Full
# Chrome's headless mode won't make a window narrower than 500px, so a
# "390px" phone shot from it is a 500px layout cut off at 390. Writes
#   docs/research/persona-reviews/raw/shots/<badge>/<page>-<desktop|phone>-NN.png
# or, for a paid guide, reviews/raw/shots/<badge>/ in the private repo
# (scripts/guides-dir.sh).
# Headless Chrome can't scroll, so each page is captured in one tall window
# and cut into tiles; blank tiles past the end of the page are dropped. A page
# taller than the window is captured again in a taller window. A page
# that can't be captured is named at the end, and the script exits 1.
set -euo pipefail

chrome=${CHROME:-$(ls -d "$HOME"/.cache/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell 2>/dev/null | sort -V | tail -1)}
if [[ ! -x $chrome ]]; then
  echo "chrome-headless-shell not found: bunx playwright install chromium-headless-shell, or set CHROME" >&2
  exit 1
fi

badge=${1:?badge slug required}
base=${2:-http://localhost:1315}

root=$(git rev-parse --show-toplevel)
home=$("$root/scripts/guides-dir.sh" "$badge")
if [[ $home == "$root" ]]; then
  guide="$root/hugo/content/merit-badges/$badge/counselor"
  shots="$root/docs/research/persona-reviews/raw/shots"
else
  guide="$home/guides/$badge/counselor"
  shots="$home/reviews/raw/shots"
fi
out="$shots/$badge"
rm -rf "$out"
mkdir -p "$out"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

pages=("counselors|/counselors/" "overview|/merit-badges/$badge/counselor/")
for dir in "$guide"/req*/; do
  name=$(basename "$dir")
  pages+=("$name|/merit-badges/$badge/counselor/$name/")
done

# Screenshot one page into $tmp/full.png, with one retry. A page that hangs
# is killed after PAGE_TIMEOUT seconds (default 60).
snap() {
  local url=$1 width=$2 height=$3 try
  for try in 1 2; do
    # Never tile the page before as this one.
    rm -f "$tmp/full.png"
    # A busy server can answer after Chrome has given up and saved a blank
    # page, and one guide's error makes every page a 500 until it is fixed.
    # Wait up to a minute for a good answer first.
    if ! curl -sf -o /dev/null --max-time "${PAGE_TIMEOUT:-60}" \
      --retry 6 --retry-delay 10 --retry-all-errors "$url"; then
      echo "no answer (try $try): $url" >&2
      continue
    fi
    if timeout -k 5 "${PAGE_TIMEOUT:-60}" "$chrome" --disable-gpu --hide-scrollbars \
      --window-size="$width,$height" --virtual-time-budget=4000 \
      --screenshot="$tmp/full.png" "$url" >/dev/null 2>&1 && [[ -s $tmp/full.png ]]; then
      return 0
    fi
    echo "no screenshot (try $try): $url at ${width}x$height" >&2
  done
  return 1
}

# width, tall window height, tile height
shoot() {
  local name=$1 url=$2 label=$3 width=$4 height=$5 tile=$6 y n file rgb blank ended blanks=0
  while true; do
    if ! snap "$url" "$width" "$height"; then
      failed+=("$name-$label")
      return 0
    fi
    # The window should be taller than the page, and the gap between the
    # page and its footer is plain background. Compare each tile with a
    # solid tile of that background (sampled at the left edge, halfway
    # down): a tile that compresses no better is past the end of the content.
    rgb=$(ffmpeg -loglevel error -i "$tmp/full.png" -vf "crop=1:1:2:$((height / 2))" -f rawvideo -pix_fmt rgb24 - | od -An -tx1 | tr -d ' \n')
    ffmpeg -loglevel error -y -f lavfi -i "color=c=0x$rgb:s=${width}x$tile" -frames:v 1 "$tmp/blank.png"
    blank=$(stat -c %s "$tmp/blank.png")
    y=0 n=1 ended=
    while ((y + tile <= height)); do
      file=$(printf '%s/%s-%s-%02d.png' "$out" "$name" "$label" "$n")
      ffmpeg -loglevel error -y -i "$tmp/full.png" -vf "crop=$width:$tile:0:$y" "$file"
      if (($(stat -c %s "$file") <= blank * 3)); then
        rm "$file"
        ended=1
        break
      fi
      y=$((y + tile))
      n=$((n + 1))
    done
    if [[ -n $ended ]]; then
      # A blank first tile is a page that Chrome saved before it was drawn,
      # not a short one. It comes and goes, so try again.
      if ((n == 1)); then
        echo "blank page (try $((blanks += 1))): $url at ${width}x$height" >&2
        ((blanks < 4)) && continue
        failed+=("$name-$label")
      fi
      return 0
    fi
    # No blank tile: the page may run past the window. Try a taller one.
    if ((height >= 80000)); then
      echo "still no end of page at ${height}px: $url" >&2
      failed+=("$name-$label")
      return 0
    fi
    # Try 16000 before going past it: beyond about 16384px, Chrome often
    # returns a blank picture at desktop width.
    height=$((height < 16000 && height * 2 > 16000 ? 16000 : height * 2))
  done
}

failed=()
for entry in "${pages[@]}"; do
  name=${entry%%|*}
  url="$base${entry#*|}"
  shoot "$name" "$url" desktop 1440 9000 1000
  shoot "$name" "$url" phone 390 20000 844
done

# The design rules Theo checks against live in uni-theme, not in this repo.
gh api repos/markgoho/uni-theme/contents/DESIGN.md -H "Accept: application/vnd.github.raw" \
  >"$shots/DESIGN.md"

ls "$out" | wc -l | xargs echo "tiles:"
echo "$out"
if ((${#failed[@]})); then
  echo "not captured in full: ${failed[*]}" >&2
  exit 1
fi
