# Counselor personas

Four merit badge counselors the counselor guides are reviewed against. Each file names one archetype; the review procedure is [`docs/agents/persona-review.md`](../agents/persona-review.md) and the skill that runs it is `.agents/skills/persona-review/`.

| File | Archetype | Person |
| --- | --- | --- |
| [new-subject-expert.md](new-subject-expert.md) | Knows the badge's subject professionally, new to counseling | Dana Reyes |
| [veteran-counselor.md](veteran-counselor.md) | Has counseled dozens of badges for decades | Hank Albrecht |
| [progressive-educator.md](progressive-educator.md) | Cares how Scouts learn more than what they learn | Ines Okafor |
| [information-designer.md](information-designer.md) | Judges how the guide is organized and presented | Theo Park |

## These are proto-personas

They are invented from what the site's owner knows about counseling. No interview, survey or analytics stands behind them. A review written as one of them is a hypothesis to weigh, never evidence of what counselors want, and never something to cite as research. When a real counselor's feedback contradicts a persona, the persona is wrong: revise the file in its own commit and name the source.

## What every file holds

- **Who they are** and **why they open the guide**: the person and the job they came to do.
- **Done looks like**: their own idea of finished, which the review walks toward.
- **Words**: how they name things. A review in their voice uses these.
- **How they judge a page**: the lens a review applies.
- **Blind spots**: what they get wrong. A review must not turn a blind spot into a finding; the procedure says how to handle one.

## Badge-specific expertise

Dana's expertise is the badge under review: a financial planner for Personal Management, a paramedic for First Aid, a park ranger for Environmental Science. The review procedure fills it in from the badge's subject. Hank, Ines and Theo are the same people for every badge.

## Theo reviews the rendered pages

Theo judges layout, so he reads screenshots as well as the content files. Run `scripts/capture-pages.sh <badge>` first (it needs the dev server). Screenshots need a model that reads images: run him on Claude (Opus by default).
