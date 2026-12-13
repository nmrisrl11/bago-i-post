# Bago I-post — Implementation plan

| Phase | Status | Current work and exit criteria |
| --- | --- | --- |
| 0 · Scaffold | Complete | React, TypeScript, Vite, styling, local npm checks, and a responsive editor are in place. |
| 1 · Rules | Baseline complete | The v1 schema, built-in EPH profile, and core checks are implemented. Expand test cases and verify the El PatronHUB profile before distribution. |
| 2 · Editor | Baseline complete | The paste-to-copy flow, findings, hashtag picker, and recovery messages are implemented. Paste checks, review actions, preview, normalization and undo are covered. Blocked clipboard recovery has browser coverage. Verify native touch selection on physical devices. |
| 3 · Polish | Open | Neutral themes, first-paint work and brand assets are complete. English and Filipino routes, the counter and discovery metadata are in place. Continue UI and feature work, then verify keyboard and touch behavior and release automation. Verify the configured asset cache headers and measure the bundle in the final pass. Verify the production build and its included profiles. |
| 4 · Member feedback | Open | Verify the production build on both language routes. The owner decides when to share it with the group and uses member feedback to prioritize follow-up work. |

The owner requests no-link warnings for both modes. Confirm this policy with admins and keep uncertain outside shares at manual review. Use the [development guide](development.md) for verification and the [handoff](handoff.md) for current release context.
