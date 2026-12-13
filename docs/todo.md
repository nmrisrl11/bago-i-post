# Bago I-post — Release checklist

## Feature freeze

Keep the count and roster. Live pointers are out of scope. See the [release review](release-review.md).

- [x] Check Worker configuration and rerun edit privacy and unsupported-message tests.
- [x] Review Filipino copy, long drafts, keyboard behavior and accessibility on both routes.
- [x] Decode 512 and 768 px QR exports with and without a logo in software.
- [x] Resolve large-text overflow and dark Rules count contrast.
- [x] Respect reduced motion in dialogs and announce stale checks once. Retest both languages.

## Editor

- [x] Align Templates and the counter, group style reset and logo actions, and place PNG size beside Download.
- [x] Simplify template selection, prioritize View rules, group QR settings and add stable previews, text sizing and export dimensions.
- [x] Add local QR creation, optional post templates, suggested tags and line numbers for multiline findings.
- [x] Owner confirmed clear QR scans from a screen and printed copies.
- [x] Bound long drafts and review lists while keeping the counter visible and every match selectable.
- [x] Review Filipino wording and long drafts in both modes. Gather member feedback after sharing.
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
- [x] Record the owner’s decision to skip native paste, selection, copy, zoom, VoiceOver and TalkBack checks for this release. These remain unverified.
- [ ] Verify the home screen icon on iOS and the masked launcher icon on Android.

## Local presence

- [x] Test 20 concurrent visitors, measure traffic and estimate daily limits in the [local audit](presence-audit.md).
- [x] Add alphabetized Filipino codenames and geometric avatars, share a connection across tabs and recover the name after reconnecting.
- [x] Display the online count in English and Filipino and suspend idle sessions.
- [x] Test room overflow, heartbeat limits, session and network limits, and randomized reconnect waits locally.

## Hosted presence

- [x] Restrict the Worker to `https://bago-i-post.vercel.app` by default and keep local test origins separate.
- [x] Confirm the Cloudflare account and Worker endpoint using the [rollout guide](development.md#hosted-presence).
- [x] Add an optional secure WebSocket endpoint and test offline editing, reconnects, duplicate tabs and full rooms with `npm run test:presence`. Keep drafts out of all presence traffic.
- [x] Deploy the Worker and [verify hosted sessions](presence-audit.md#hosted-verification) without changing the public editor.
- [x] Verify [both hosted rate limits and recovery](presence-audit.md#hosted-limits-and-usage), Worker CPU and account-wide Worker requests.
- [x] Confirm Workers Free and daily allowances in the dashboard.
- [x] Reconcile [delayed Durable Object metrics](presence-audit.md#durable-object-telemetry) with the live sessions.
- [x] Obtain rollout approval and configure VITE_PRESENCE_URL for Vercel Production only.
- [x] Verify [6268454 in production](handoff.md#last-verification) on both routes at 320 and 1280 px, including privacy, roster sharing, keyboard focus, offline editing, reconnects and a simulated Worker outage.

## First community release

- [x] Refresh the slogan, localized descriptions, Open Graph artwork, brand sheet and CI asset checks.
- [x] Add the repository link to About, production page counts to Privacy and Search Console verification to both pages.
- [x] Cover missing pages, failed startup and in-memory draft recovery in both languages.
- [x] Audit source references, test-only helpers, assets, documentation links and release claims.
- [x] Verify public GitHub visibility and MIT license detection. About links to the source in both languages.
- [ ] Verify [hosted recovery and metadata](development.md#release-smoke-checks) on both routes, including the new share image and missing-page responses.
- [ ] Confirm page views in Vercel and site ownership in Google Search Console.
- [ ] Resolve redistribution of the EPH lists and guide summaries already visible in the public repository and its history. Confirm separate terms for the two owner-maintained skills.
- [x] Keep ordinary link warnings in both modes. Leave bare bracketed and spaced addresses unflagged. The 43 app-added keyword forms remain distinct from official entries.
- [x] Limit planned sharing to EPH. Native outside shares require manual review. Anyone with the URL can read the bundled lists. Check redistribution guidance before wider sharing.
- [x] Configure [Lefthook and parallel CI checks](development.md#git-hooks-and-ci).
- [x] Set the three [Vercel Actions secrets](development.md#production-deployment).
- [x] Confirm the [first hosted run](https://github.com/nmrisrl11/bago-i-post/actions/runs/49092338913) deployed once through Actions after all checks passed.
- [x] Verify npm, TypeScript and Chromium cache reuse and a single successful production deployment on the [follow-up run](https://github.com/nmrisrl11/bago-i-post/actions/runs/49092707362).
- [x] Verify localized titles, canonical URLs, share image and discovery files on the deployed host.
- [ ] Check the rendered share card in Facebook before the group announcement.
- [x] Verify the [production rollout](https://github.com/nmrisrl11/bago-i-post/actions/runs/49102127959), both language pages, asset caching and discovery files.
- [ ] Owner decides when to announce the app and invite feedback.

## Final optimization pass

- [x] Measure the main bundle and verify production cache headers and the rollout asset hash.
- [ ] After the freeze, evaluate splitting, upgrade behavior and offline launch requirements.

See the [handoff](handoff.md) for the latest verification and the [implementation plan](implementation-plan.md) for phase criteria.
