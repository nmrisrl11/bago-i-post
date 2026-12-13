# Bago I-post — Implementation plan

| Phase | Status | Current work and exit criteria |
| --- | --- | --- |
| 0 · Scaffold | Complete | React, TypeScript, Vite, styling, local npm checks, and a responsive editor are in place. |
| 1 · Rules | Baseline complete | The v1 schema, built-in EPH profile, and core checks are implemented. Expand test cases and verify the El PatronHUB profile before distribution. |
| 2 · Editor | Baseline complete | The paste-to-copy flow, findings, hashtag picker, and recovery messages are implemented. Paste checks, review actions, preview, normalization and undo are covered. Blocked clipboard recovery has browser coverage. |
| 3 · Polish | Open | Neutral themes, first-paint work and brand assets are complete. English and Filipino routes, the counter and discovery metadata are in place. The gated rollout and hashed asset cache policy passed verification. The [release review](release-review.md) covers bundle measurements and accessibility findings. Recovery pages, analytics and revised discovery assets are implemented. The owner verified installed icons and the Facebook card. The owner confirmed installed iPhone header clearance. Live recovery passed in both languages. The owner verified [PostHog delivery](handoff.md#last-verification) on both routes. Check the [bundle](release-review.md#local-build-and-accessibility-review) and [roster](presence-audit.md#local-roster-review) after rollout. |
| 4 · Member feedback | Open | The [production rollout](handoff.md#last-verification) passed on both language routes. Confirm profile distribution and finish the [release checklist](todo.md#first-community-release). The owner decides when to share it with the group and uses member feedback to prioritize follow-up work. |

The owner plans to share the app only with EPH and requests link warnings in both modes, excluding bare addresses with spaced or bracketed dots. Keep native outside shares at manual review. Use the [development guide](development.md) for verification and the [handoff](handoff.md) for current release context.
