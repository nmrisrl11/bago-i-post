# Bago I-post — Project handoff

## Current state

On December 13, 2026, [run 6](https://github.com/nmrisrl11/bago-i-post/actions/runs/49110217982) passed all seven jobs and deployed `0453ff2` from main to Vercel. The [English](https://bago-i-post.vercel.app/) and [Filipino](https://bago-i-post.vercel.app/fil/) editors are live. The group announcement is pending. Keep features frozen and leave the separately deployed presence Worker unchanged.

**First decision for the next session** · EPH redistribution permission remains unconfirmed. The owner asked about a possible refusal. No refusal was reported and no fallback was implemented. The [public repository](https://github.com/nmrisrl11/bago-i-post) and its history contain the lists and guide summaries. The production build also exposes the lists. The app’s MIT license does not establish [permission for group material](../THIRD_PARTY_NOTICES.md#group-content). Recommend pausing the announcement and discussing temporary withdrawal of the material with the owner while permission is pending.

## Where to pick up

1. Confirm the admins’ decision and scope with the owner. If approved, record what can be shared in the repository and website. If declined, review the [fallback plan](todo.md#eph-redistribution) with the owner before implementation.
2. The owner verified both installed icons, the hosted JPEG, the Facebook card, Vercel page views and Search Console ownership. The owner approved public inclusion of both maintained skills. Screen and paper QR scans were confirmed. Native paste, selection, copy, zoom, VoiceOver and TalkBack were waived and remain unverified.
3. Retest the installed iPhone header in portrait after deploying the safe area change. Check both themes, rotate and open the QR dialog. Finish the [release smoke checks](development.md#release-smoke-checks) for live recovery and outgoing analytics using a synthetic draft.
4. The owner decides when to announce the app. Gather feedback on Filipino wording and mobile dialogs. Track remaining work in the [release checklist](todo.md) and keep private notes in `docs/todo.local.md`.

## Implementation notes

- Start with the [sample workflow](../README.md#try-the-sample-workflow), [architecture](architecture.md) and [development guide](development.md). Shared identity and links live in [content.ts](../src/data/content.ts). Keep both locale files in sync.
- The [rules guide](rules.md) covers 52 listed terms, 43 app-added forms and 70 official hashtags. Link warnings in both modes are an owner decision. Native outside shares need manual review. The cleanup removed two test-only wrappers without changing rule behavior.
- Drafts remain in React state. A retry after a render failure keeps text and mode. Reloading clears the draft. Analytics accepts canonical editor page views only. The [presence audit](presence-audit.md) covers the roster, temporary codenames, limits and recovery.
- The main bundle still exceeds Vite’s 500 kB warning threshold. Defer splitting and offline launch decisions until after the freeze.

## Last verification

The local safe area update passed 20 unit tests and 92 Chromium editor cases, including [simulated Home Screen launches](../tests/e2e/safe-area.spec.ts) on both routes. Verify the actual status bar blur on an installed iPhone after deployment.

Run 6 resolved both test failures from run 5. The saved-theme test checks the visible startup fallback and the simulated host supplies an offline analytics script. The build, formatting, lint, type checks, 20 unit tests, 88 editor tests and 18 presence tests passed locally. Live checks verified the bilingual About dialog, MIT wording, GitHub link, verification tag, share image URL and localized HTTP 404 responses. Analytics and presence were blocked in the smoke-test browser, so those checks did not verify live telemetry.

Before the final cleanup, the local production build, lint, formatting, 20 unit tests and 12 targeted [recovery cases](../tests/e2e/recovery.spec.ts) passed. The recovery review covered desktop and emulated mobile Chromium, both languages, missing assets and enlarged text. A simulated production origin exercised the page view filter. The owner subsequently confirmed dashboard receipt. See the latest CI run for the final snapshot.

The earlier [controlled rollout](https://github.com/nmrisrl11/bago-i-post/actions/runs/49102127959) at `6268454` passed all seven jobs. Live Chromium checks at 320 and 1280 px covered both routes, metadata, caching, keyboard focus, private draft review, roster sharing, offline editing, reconnects and simulated Worker failure. The [release review](release-review.md) records the later local accessibility and Filipino copy work.
