# Bago I-post — Project handoff

## Current state

The bilingual draft checker and online roster are live at [English](https://bago-i-post.vercel.app/) and [Filipino](https://bago-i-post.vercel.app/fil/). The owner reported a successful deployment before the December 13 release update. The group announcement is pending. Keep features frozen and leave the separately deployed presence Worker unchanged.

The update through `db393a4` adds production page counts, a GitHub link in About, Google Search Console verification, new [share artwork](../public/brand/og-image.jpg) and localized recovery pages. Verify this update separately from the earlier rollout. GitHub Actions deploys a push to main only after its checks pass.

## Where to pick up

1. Check the latest main workflow and follow the [release smoke checks](development.md#release-smoke-checks). Verify both routes, recovery, the rendered share image, analytics and Search Console. Check that the editor still works if presence or analytics is unavailable.
2. The owner will review the iOS and Android installed icons and the rendered Facebook share card. Fetching the JPEG alone does not test the card. Screen and paper QR scans were confirmed. Native paste, selection, copy, zoom, VoiceOver and TalkBack were waived and remain unverified.
3. Confirm distribution rights for the bundled EPH profile. Sharing the URL only in EPH leaves the lists readable by anyone with the link. Keep source guides private. The [repository](https://github.com/nmrisrl11/bago-i-post) is public and GitHub identifies the MIT license. Group lists and guide summaries are visible in history. Review the [outstanding permissions](../THIRD_PARTY_NOTICES.md#group-content) with the owner.
4. The owner decides when to announce the app. Gather feedback on Filipino wording and mobile dialogs. Track remaining work in the [release checklist](todo.md) and keep private notes in `docs/todo.local.md`.

## Implementation notes

- Start with the [sample workflow](../README.md#try-the-sample-workflow), [architecture](architecture.md) and [development guide](development.md). Shared identity and links live in [content.ts](../src/data/content.ts). Keep both locale files in sync.
- The [rules guide](rules.md) covers 52 listed terms, 43 app-added forms and 70 official hashtags. Link warnings in both modes are an owner decision. Native outside shares need manual review. The cleanup removed two test-only wrappers without changing rule behavior.
- Drafts remain in React state. A retry after a render failure keeps text and mode. Reloading clears the draft. Analytics accepts canonical editor page views only. The [presence audit](presence-audit.md) covers the roster, temporary codenames, limits and recovery.
- The main bundle still exceeds Vite’s 500 kB warning threshold. Defer splitting and offline launch decisions until after the freeze.

## Last verification

Run 5 for `6823584` stopped before deployment. The saved-theme test expected a blank page after startup failed. The simulated host tried to load Vercel’s analytics script from disk. Updated tests check the visible fallback and supply an offline response for that script. After the fixes and About update, the production build, formatting, lint, all 88 editor tests and all 18 presence tests passed locally. Verify the next workflow before marking the release live.

Before the final cleanup, the local production build, lint, formatting, 20 unit tests and 12 targeted [recovery cases](../tests/e2e/recovery.spec.ts) passed. The recovery review covered desktop and emulated mobile Chromium, both languages, missing assets and enlarged text. A simulated production origin exercised the page view filter. Live dashboard receipt remains unverified. See the latest CI run for the final snapshot.

The earlier [controlled rollout](https://github.com/nmrisrl11/bago-i-post/actions/runs/49102127959) at `6268454` passed all seven jobs. Live Chromium checks at 320 and 1280 px covered both routes, metadata, caching, keyboard focus, private draft review, roster sharing, offline editing, reconnects and simulated Worker failure. The [release review](release-review.md) records the later local accessibility and Filipino copy work.
