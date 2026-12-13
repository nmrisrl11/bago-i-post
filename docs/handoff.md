# Bago I-post — Project handoff

## Current state

December 13, 2026 · The [production deployment](https://github.com/nmrisrl11/bago-i-post/actions/runs/49117971286) of `ac7cde5` passed on main. Live PostHog verification passed across the [English](https://bago-i-post.vercel.app/) and [Filipino](https://bago-i-post.vercel.app/fil/) editors. The group announcement is pending. Keep features frozen and leave the separately deployed presence Worker unchanged.

**EPH redistribution** · EPH redistribution permission remains unconfirmed. The owner asked about a possible refusal. No refusal was reported and no fallback was implemented. The [public repository](https://github.com/nmrisrl11/bago-i-post) and its history contain the lists and guide summaries. The production build also exposes the lists. The app’s MIT license does not establish [permission for group material](../THIRD_PARTY_NOTICES.md#group-content). Recommend pausing the announcement and discussing temporary withdrawal of the material with the owner while permission is pending.

## Where to pick up

1. Confirm the admins’ decision and scope with the owner. If approved, record what can be shared in the repository and website. If declined, review the [fallback plan](todo.md#eph-redistribution) with the owner before implementation.
2. The owner decides when to announce the app. Gather feedback on Filipino wording and mobile dialogs. Track remaining work in the [release checklist](todo.md) and keep private notes in `docs/todo.local.md`.

## Implementation notes

- Start with the [sample workflow](../README.md#try-the-sample-workflow), [architecture](architecture.md) and [development guide](development.md). Shared identity and links live in [content.ts](../src/data/content.ts). Keep both locale files in sync.
- The [rules guide](rules.md) covers 52 listed terms, 43 app-added forms and 70 official hashtags. Link warnings in both modes are an owner decision. Native outside shares need manual review.
- Drafts remain in React state. A retry after a render failure keeps text and mode. Reloading clears the draft. The [presence audit](presence-audit.md) covers the roster, temporary codenames, limits and recovery.
- Vercel counts canonical editor page views. The owner requested [PostHog action counts](analytics.md) during the freeze. Vercel Production has the verified shared US project settings. The owner confirmed that Discard client IP data is enabled for the shared PostHog project. The pinned Bago I-post Draft Activity dashboard filters all four rolling 30-day SQL insights to `app = bago-i-post`.
- The [local build review](release-review.md#local-build-and-accessibility-review) covers the new chunk boundaries and cache policy. Verify headers after the next owner-approved deployment. Offline launch remains deferred.

## Last verification

On December 13, 2026, Brave sent no PostHog events with Global Privacy Control enabled. In a temporary Brave session with analytics allowed, entering text alone sent nothing. The English Post test covered the check button, successful copy, all five writing tools and a QR download request. The Filipino Comment test simulated a paste and an unavailable clipboard to trigger the manual copy prompt.

All ten requests returned HTTP 200 and contained no draft or QR content. After a few minutes, PostHog showed exactly one record per action and no stored `$ip` values. All four refreshed insights matched, including two checks, one successful copy, one manual prompt and one QR request. These synthetic events count toward production totals.

Before the direct handoff, the analytics implementation passed the build, type checks, lint, formatting, 23 unit tests and 92 Chromium editor cases. An isolated production simulation intercepted all ten actions in English and Filipino using a fake project token. That simulation sent no events to the shared project.

For the earlier [deployment of `bf3ad84`](https://github.com/nmrisrl11/bago-i-post/actions/runs/49112663564), the owner confirmed the installed iPhone header was clear of the status bar blur. Live Brave recovery passed in Post and Comment on both `/` and `/fil/`. The read-only draft preserved whitespace and line breaks and was selectable. Try again restored editable text and mode, checking worked again and reload cleared the draft. The test used a synthetic multiline draft and simulated a render failure in a fresh tab. It left the clipboard untouched.

The owner confirmed Vercel Analytics recorded only `/` and `/fil/`. This dashboard check did not inspect raw request payloads. The owner also verified both installed icons, the hosted JPEG, the rendered Facebook card, Search Console ownership and QR scans on screen and paper. Public inclusion of both owner-maintained skills is approved. Native mobile paste, selection, copy, zoom, VoiceOver and TalkBack were waived and remain unverified.

The safe area update passed the local build, lint, formatting, type checks, 20 unit tests and 92 Chromium editor cases, including [simulated Home Screen launches](../tests/e2e/safe-area.spec.ts) on both routes.

Earlier, [run 6](https://github.com/nmrisrl11/bago-i-post/actions/runs/49110217982) deployed `0453ff2` and resolved both test failures from run 5. The saved-theme test checks the visible startup fallback and the simulated host supplies an offline analytics script. The build, formatting, lint, type checks, 20 unit tests, 88 editor tests and 18 presence tests passed locally. Live checks verified the bilingual About dialog, MIT wording, GitHub link, verification tag, share image URL and localized HTTP 404 responses. Analytics and presence were blocked in the smoke-test browser, so those checks did not verify live telemetry.

Before the final cleanup, the local production build, lint, formatting, 20 unit tests and 12 targeted [recovery cases](../tests/e2e/recovery.spec.ts) passed. The recovery review covered desktop and emulated mobile Chromium, both languages, missing assets and enlarged text. A simulated production origin exercised the page view filter. The owner subsequently confirmed dashboard receipt.

The earlier [controlled rollout](https://github.com/nmrisrl11/bago-i-post/actions/runs/49102127959) at `6268454` passed all seven jobs. Live Chromium checks at 320 and 1280 px covered both routes, metadata, caching, keyboard focus, private draft review, roster sharing, offline editing, reconnects and simulated Worker failure. The [release review](release-review.md) records the later local accessibility and Filipino copy work.
