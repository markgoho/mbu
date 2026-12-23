#!/usr/bin/env bash
# Install the pre-push hook that keeps paid guides out of this public repo.
# `bun install` runs it (package.json "prepare"). The hook is a copy in the
# shared .git/hooks, so it covers every worktree and every branch. A hook
# that someone else put there is left alone, with a warning.
set -euo pipefail

common=$(git rev-parse --path-format=absolute --git-common-dir 2>/dev/null) || exit 0
root=$(git rev-parse --show-toplevel)
hook="$common/hooks/pre-push"
mark="# mbu check-paid-guides hook"

if [[ -e $hook ]] && ! grep -qF "$mark" "$hook"; then
  echo "install-hooks: $hook exists and is not ours; the paid-guide check is NOT installed" >&2
  exit 0
fi
mkdir -p "$common/hooks"
cp "$root/scripts/check-paid-guides.sh" "$common/hooks/check-paid-guides.sh"
printf '#!/usr/bin/env bash\n%s\nexec "$(dirname "$0")/check-paid-guides.sh" --pre-push\n' "$mark" >"$hook"
chmod +x "$hook" "$common/hooks/check-paid-guides.sh"
