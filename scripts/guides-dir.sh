#!/usr/bin/env bash
# Where a counselor guide lives.
#
#   scripts/guides-dir.sh          the private repo of paid guides
#   scripts/guides-dir.sh <badge>  the repo that holds this badge's guide:
#                                  the current mbu checkout when the badge's
#                                  guide is free, else the private repo
#
# The private repo (markgoho/mbu-guides) is $MBU_GUIDES_DIR, or mbu-guides
# beside the main mbu checkout, also when run from a git worktree.
set -euo pipefail

root=$(git rev-parse --show-toplevel)
main=$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")
private=${MBU_GUIDES_DIR:-$(dirname "$main")/mbu-guides}

if [[ -n ${1:-} ]]; then
  data="$root/hugo/data/merit-badges/$1.json"
  [[ -f $data ]] || { echo "no badge data: $data" >&2; exit 1; }
  if "$root/scripts/check-paid-guides.sh" --is-free "$1"; then
    echo "$root"
    exit 0
  fi
fi

if [[ ! -d $private/guides ]]; then
  echo "no private guides repo at $private: clone markgoho/mbu-guides there, or set MBU_GUIDES_DIR" >&2
  exit 1
fi
echo "$private"
