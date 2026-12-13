# Bago I-post — Release checklist

## Editor

- [x] Align Templates and the counter, group style reset and logo actions, and place PNG size beside Download.
- [x] Simplify template selection, prioritize View rules, group QR settings and add stable previews, text sizing and export dimensions.
- [x] Add local QR creation, optional post templates, suggested tags and line numbers for multiline findings.
- [ ] Scan both PNG widths on iOS and Android from a screen and paper. Compare a plain code with a centered logo and confirm the decoded text.
- [x] Bound long drafts and review lists while keeping the counter visible and every match selectable.
- [ ] Review Filipino wording and test long Post and Comment drafts with the phone keyboard open.
- [x] Add English and Filipino routes, preserve the review on language changes and count characters inside the draft field.
- [x] Generate localized social and search metadata, sitemap, robots, llms.txt and install manifest.
- [x] Apply the porcelain identity, update launch icons and share artwork, and verify flat SVG favicon theme changes.
- [x] Group header and footer controls, add About, and link to official guidance from Review and View rules.
- [x] Centralize copy and metadata, generate the web manifest, and refresh the brand sheet and social preview.
- [x] Add post and comment previews and compare Original with Cleaned up. Cover cancellation, undo and long drafts at 320 px.
- [x] Check selected keyword variants in posts and comments while preserving original text ranges.
- [x] Soften field borders, align inset radii, group review messages and restructure Privacy and How it works.
- [x] Use neutral controls, tinted dialog backdrops, and shadcn scroll areas for the picker and rules browser.
- [x] Separate shared layout, editor components and reusable shadcn controls.
- [x] Add the inset workspace, responsive header, and Privacy and How it works dialogs.
- [x] Test built-in El PatronHUB checks on first load and refresh, mode changes, stale results, match selection and dialog focus in desktop and emulated mobile Chromium.
- [x] Cover paste review, literal fragments, per-mode links, mixed tags, preview, normalization and undo.
- [x] Cover blocked clipboard access, read-only selection, recovery, stale requests and button feedback in Playwright.
- [ ] Check mobile paste, selection and copy on physical devices. Review zoom, screen-reader announcements and long drafts.
- [ ] Verify the home screen icon on iOS and the masked launcher icon on Android.

## Local presence

- [x] Test 20 concurrent visitors, measure traffic and estimate daily limits in the [local audit](presence-audit.md).
- [x] Add alphabetized Filipino codenames and geometric avatars, share a connection across tabs and recover the name after reconnecting.
- [x] Display the online count in English and Filipino and suspend idle sessions.
- [x] Test room overflow, heartbeat limits, session and network limits, and randomized reconnect waits locally.
- [ ] Confirm the production origin and review hosted limits, CPU usage and shared network behavior before enabling public presence.

## First community release

- [ ] Review the El PatronHUB profile with admins and agree on distribution. Confirm link, outside-share and bracketed-link policies.
- [x] Configure [Lefthook and parallel CI checks](development.md#git-hooks-and-ci).
- [x] Set the three [Vercel Actions secrets](development.md#production-deployment).
- [x] Confirm the [first hosted run](https://github.com/nmrisrl11/bago-i-post/actions/runs/49092338913) deployed once through Actions after all checks passed.
- [ ] Verify CI cache reuse on a follow-up run.
- [x] Verify localized titles, canonical URLs, share image and discovery files on the deployed host.
- [ ] Check the rendered share card in Facebook before the group announcement.
- [ ] Verify the deployed build before sharing it with members. Keep analytics decisions separate from the launch.

## Final optimization pass

- [ ] Measure the main bundle and evaluate splitting after feature work.
- [ ] Verify cache invalidation, install behavior and offline requirements.

See the [handoff](handoff.md) for the latest verification and the [implementation plan](implementation-plan.md) for phase criteria.
