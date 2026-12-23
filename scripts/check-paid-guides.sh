#!/usr/bin/env bash
# Keep paid counselor guides out of this public repo (#365).
#
#   scripts/check-paid-guides.sh                    check the files of HEAD (CI)
#   scripts/check-paid-guides.sh --is-free <badge>  exit 0 when its guide is free
#   scripts/check-paid-guides.sh --pre-push         the git hook: reads the
#                                                   pushed refs from stdin
#
# A guide is free when the badge is Eagle-required, or is Cybersecurity (the
# pilot). For any other badge, a counselor/ folder or a persona review fails.
# The hook checks every commit being pushed, not only the last: a file that
# one commit adds and the next removes is still published.
#
# scripts/install-hooks.sh copies this file into .git/hooks, so it also runs
# on a branch that does not have it. Keep it self-contained.
set -euo pipefail

free_extra=" cybersecurity "
data_dir=hugo/data/merit-badges

# is_free <badge> <commit>
is_free() {
  [[ $free_extra == *" $1 "* ]] && return 0
  git show "$2:$data_dir/$1.json" 2>/dev/null | grep -E '"eagle_required": *true' >/dev/null
}

# Read paths on stdin; print those that belong to a paid guide at <commit>.
paid_paths() {
  local commit=$1 badges path badge
  badges=$(git ls-tree --name-only "$commit" "$data_dir/" | sed -n 's|.*/\(.*\)\.json$|\1|p')
  while IFS= read -r path; do
    badge=
    if [[ $path =~ (^|/)([a-z0-9-]+)/counselor/ ]]; then
      badge=${BASH_REMATCH[2]}
      grep -qxF -- "$badge" <<<"$badges" || continue
    elif [[ $path =~ persona-reviews/.*[0-9]{4}-[0-9]{2}-[0-9]{2}-(.+)$ ]]; then
      # <date>-<badge>-...: the longest badge slug the name starts with.
      badge=$(while IFS= read -r b; do
        if [[ ${BASH_REMATCH[1]} == "$b"[-.]* ]]; then echo "$b"; fi
      done <<<"$badges" | awk '{ print length, $0 }' | sort -rn | head -1 | cut -d' ' -f2)
    fi
    [[ -z $badge ]] && continue
    is_free "$badge" "$commit" || echo "$path"
  done
}

fail() {
  {
    echo "Paid counselor guide content is in this public repo (#365):"
    sed 's/^/  /' <<<"$1"
    echo "It belongs in the private repo markgoho/mbu-guides. Take it out of every commit, not only the last."
  } >&2
  exit 1
}

case ${1:-} in
  --is-free)
    is_free "${2:?badge required}" HEAD
    ;;
  --pre-push)
    zero=0000000000000000000000000000000000000000
    while read -r _ local_sha _ remote_sha; do
      [[ $local_sha == "$zero" ]] && continue
      range=("$local_sha" --not --remotes=origin)
      if [[ $remote_sha != "$zero" ]] && git cat-file -e "$remote_sha" 2>/dev/null; then
        range+=("$remote_sha")
      fi
      # -m: also list what a merge commit brings in or adds itself.
      paths=$(git log -m --diff-filter=d --name-only --format= "${range[@]}" | sort -u)
      [[ -z $paths ]] && continue
      bad=$(paid_paths "$local_sha" <<<"$paths")
      [[ -z $bad ]] || fail "$bad"
    done
    ;;
  "")
    bad=$(git ls-tree -r --name-only HEAD | paid_paths HEAD)
    [[ -z $bad ]] || fail "$bad"
    ;;
  *)
    echo "unknown option: $1" >&2
    exit 2
    ;;
esac
