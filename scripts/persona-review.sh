#!/usr/bin/env bash
# Run a counselor-guide persona review headlessly.
#
#   scripts/persona-review.sh <persona|all> <target> [claude|or|agy] [model]
#
#   persona  new-subject-expert | veteran-counselor | progressive-educator |
#            information-designer (or dana | hank | ines | theo), or "all"
#            for the four in parallel. Theo reads screenshots: run
#            scripts/capture-pages.sh <badge> first, and use a model that
#            reads images (claude).
#   target   a badge slug (personal-management) or a page (personal-management/req2)
#   harness  claude (default): Claude Code
#            or: claude-or, Claude Code via OpenRouter (default model
#                deepseek/deepseek-v4.1-flash-1214); the claude-or function
#                lives in ~/.bashrc, so it runs in an interactive bash
#            agy: Antigravity CLI
#   model    optional; passed as --model (claude defaults to opus)
#
# Re-review: set PREVIOUS=<earlier review file> and TRIAGE=<triage file>;
# the persona checks each finding against the new commit
# (docs/agents/persona-review.md, "Responding to a round").
#
# Each review is written to docs/research/persona-reviews/raw/ (gitignored),
# or for a paid guide to reviews/raw/ in the private repo
# (scripts/guides-dir.sh).
# The procedure is docs/agents/persona-review.md; the reviewer only reads.
set -euo pipefail

persona=${1:?persona required (or "all")}
target=${2:?target required (badge slug or badge/reqN)}
harness=${3:-claude}
model=${4:-}

root=$(git rev-parse --show-toplevel)
badge=${target%%/*}
home=$("$root/scripts/guides-dir.sh" "$badge")
where= dirs=()
if [[ $home == "$root" ]]; then
  outdir="$root/docs/research/persona-reviews/raw"
else
  outdir="$home/reviews/raw"
  dirs=(--add-dir "$home")
  where=" This is a paid guide in the private repo: read its pages in $home/guides/$badge/counselor/ in place of hugo/content/merit-badges/$badge/counselor/, and the screenshots and DESIGN.md in $home/reviews/raw/shots/. Everything else is in this repo."
fi
mkdir -p "$outdir"

slug_of() {
  case "$1" in
    dana | new-subject-expert) echo new-subject-expert ;;
    hank | veteran-counselor) echo veteran-counselor ;;
    ines | progressive-educator) echo progressive-educator ;;
    theo | information-designer) echo information-designer ;;
    *) echo "unknown persona: $1" >&2; return 1 ;;
  esac
}

harness_name() {
  case "$1" in
    claude) echo claude ;;
    or) echo claude-or ;;
    agy) echo agy ;;
    *) echo "unknown harness: $1" >&2; return 1 ;;
  esac
}

run_one() {
  local slug=$1 name prompt out tag
  name=$(harness_name "$harness")
  # Pin a model per harness so a re-review runs on the same model as the
  # review it checks. agy keeps its own default (Gemini).
  [[ $harness == claude && -z $model ]] && model=opus
  [[ $harness == or && -z $model ]] && model=deepseek/deepseek-v4.1-flash-1214
  tag=${model:-default}
  out="$outdir/$(date +%F)-${target//\//-}-$slug-$name-${tag//\//_}${PREVIOUS:+-recheck}.md"
  prompt="Use the persona-review skill: follow docs/agents/persona-review.md with persona=$slug and target=$target. Harness: $name. Commit: $(git -C "$home" rev-parse --short HEAD).$where Read files only; do not run commands or edit anything. Reply with the review markdown only."
  if [[ -n ${PREVIOUS:-} ]]; then
    prompt="$prompt This is a re-review: your earlier review is $PREVIOUS and the triage of it is ${TRIAGE:?TRIAGE required with PREVIOUS}. Follow step 2 of 'Responding to a round': first a 'Findings re-checked' section with each earlier finding id (from the triage) marked resolved, not resolved (why), or disagree with the decision (why); then review only what changed, in the usual format."
  fi

  case "$harness" in
    claude)
      claude -p "$prompt" ${model:+--model "$model"} "${dirs[@]}" \
        --allowedTools "Read" "Grep" "Glob" >"$out"
      ;;
    or)
      bash -ic 'claude-or "$@"' _ -p "$prompt" --model "$model" "${dirs[@]}" \
        --allowedTools "Read" "Grep" "Glob" >"$out"
      ;;
    agy)
      agy -p "$prompt" --mode plan "${dirs[@]}" ${model:+--model "$model"} >"$out"
      ;;
  esac
  echo "$out"
}

cd "$root"
if [[ $persona == all ]]; then
  for p in new-subject-expert veteran-counselor progressive-educator information-designer; do
    run_one "$p" &
  done
  wait
else
  run_one "$(slug_of "$persona")"
fi
