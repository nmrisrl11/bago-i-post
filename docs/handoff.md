# Bago I-post — Project handoff

## Current state

On December 13, 2026, [commit 6268454](https://github.com/nmrisrl11/bago-i-post/commit/6268454133074f3d603047ac7a90f7740c8789a7) reached main. All seven jobs in the [production rollout](https://github.com/nmrisrl11/bago-i-post/actions/runs/49102127959) passed. The [English](https://bago-i-post.vercel.app/) and [Filipino](https://bago-i-post.vercel.app/fil/) editors are live with presence enabled. The owner has yet to announce the app to the group.

Vercel Production alone has VITE_PRESENCE_URL. The [Cloudflare Worker](presence-audit.md#hosted-verification) deploys separately. Active tabs in the same browser profile can share a connection and a temporary Filipino codename. The roster shows names and avatars. Drafts, selections and cursor movements stay private. A connection failure hides the count while editing continues. See [local testing](development.md#local-presence), [hosted usage](presence-audit.md#durable-object-telemetry) and [rollback](development.md#hosted-presence).

The private repository has a working Vite scaffold and browser-only editor with built-in El PatronHUB rules and a paste-to-copy flow. Local formatting, lint, unit, and Playwright commands are available. The production build includes the app and third-party license notices.

Shared copy, guide links and page metadata live in [src/data/content.ts](../src/data/content.ts). The header groups View rules, QR code, Language and Theme. The [English and Filipino routes](architecture.md#language-and-discovery) use react-i18next. Post templates share the counter row. The picker suggests relevant tags and multiline findings show their line numbers. The standalone QR designer supports local logo customization and verified PNG downloads. About, How it works and Privacy live in the footer. Review and View rules link to official group guidance.

Preview shows a group post or comment bubble. Normalize compares the original draft with the proposed cleanup. The checker and profile live in [src/lib/rules](../src/lib/rules).

Copy draft shows Copied on success. Denied or unavailable clipboard writes open a manual copy dialog with the full read-only draft selected. See [clipboard tests](../tests/e2e/copy.spec.ts).

The inset workspace combines drafting and review. Shared header and footer components live in `src/components/layout`. Draft controls and results live in `src/features/editor`. Check existing shadcn primitives in `src/components/ui` before adding controls.

## Owner decisions and working defaults

- Folder is `bago-i-post` and display name is **Bago I-post**.
- First audience is El PatronHUB. The owner plans to polish the app, share it with the group, and use member feedback to prioritize updates.
- Lead with a browser-only plain-text checker and preserve drafts for search and readability.
- Stack is React, TypeScript, Vite, npm, Tailwind CSS v4, shadcn/ui with Radix, Zod, OXC, tailwind-lint, Vitest, and Playwright. React owns the single-screen state.
- The app bundles [EPH revision 2](../src/lib/rules/eph.json) with 52 listed terms, 43 app-added forms and 70 official tags. The owner plans to share the URL only in EPH. Both modes warn about ordinary links and leave bare `example[.]com` and `example . com` unflagged. Native outside shares still need manual review.
- The [Message Check identity](brand.md) pairs a white porcelain speech bubble on a black tile with neutral light and dark surfaces. Tabs and focus use neutral tones. Dialogs use tinted backdrops without blur. View rules separates keywords and hashtags into searchable lists. System follows the device setting. SVG favicons track the active theme. The flat React mark in About is ready for future animation.
- [Lefthook and GitHub Actions](development.md#git-hooks-and-ci) are configured. The Vercel project is linked and the owner added all three repository secrets. Check [release verification](todo.md#first-community-release) for hosted CI, deployment and profile review status.

## Where to pick up

**Feature freeze** · Keep the existing presence roster without live pointers. No Worker change is needed. The [release review](release-review.md) covers the local accessibility and Filipino wording fixes. The last verified production deployment below predates these fixes.

**Before sharing with El PatronHUB**, check the installed icons and Facebook preview when convenient. Sharing the URL only in EPH does not limit who can open it. Anyone with the URL can read the bundled lists. Keep the original guides private and distinguish the owner’s link policy from verified admin guidance. See the [rules guide](rules.md).

1. Open the Bago I-post project folder and read the [agent instructions](../AGENTS.md), the [README](../README.md), and this handoff. Review the [release checklist](todo.md). Local maintainer notes stay in `docs/todo.local.md`.
2. Run the sample from the [README walkthrough](../README.md#try-the-sample-workflow) when starting work on the editor. Use the [development commands](development.md#local-workflow) for checks.
3. The owner confirmed clear on-screen and printed QR scans. Native phone editing, VoiceOver, TalkBack and native zoom checks were waived for this release. Keep those marked unverified.
4. Check the latest main workflow and verify both production routes after deployment. The owner will review installed icons and the rendered Facebook share card later. An [image](../public/brand/social-preview.jpg) request alone cannot verify the card.
5. The [bundle and cache review](release-review.md#what-passed) is complete. Defer offline launch and splitting decisions during the freeze. The configured build produced about 619 kB of minified main JavaScript before compression. The QR designer loads separately at about 61 kB gzipped.

## Local verification

The [release review](release-review.md) records the four fixes, six Filipino wording changes, browser regressions and 52 clean automated accessibility scans. The experimental link matcher was reverted before publication. Check CI for the final test results and deployment status.

## Last verification

The [controlled rollout](https://github.com/nmrisrl11/bago-i-post/actions/runs/49102127959) passed live Chromium checks on both routes at 320 and 1280 px. Checks covered localized metadata, the roster, keyboard focus, Privacy, horizontal overflow and draft review. Tabs shared a visitor and separate browser profiles changed the count. Offline editing preserved the draft and reconnecting restored the codename. Only heartbeats appeared in outgoing socket frames. With the Worker blocked in the test browser, both editors kept working while the count stayed hidden and the client retried.

Both pages served the configured JavaScript with a one-year immutable cache policy. The share image, sitemap, robots.txt, llms.txt and web manifest returned HTTP 200. See the [release checklist](todo.md#first-community-release) for remaining manual checks.

On December 13, 2026, the updated editor passed the production build, 17 Vitest checks and 68 Playwright cases across desktop and emulated mobile Chromium. Two simulated hosted tests covered reconnects and private editing at 320 and 1280 px. Both language pages now resolve font preload URLs before localization. Sixteen [local presence tests](presence-audit.md) covered network and session throttling, backoff, overflow recovery with a 21st visitor, clean disconnects, storage recovery, pasted links from hidden tabs, cross-tab handover, codename retention, roster scrolling, offline and socket recovery, foreign origins and unsupported messages. The QR suite covers both export widths (512 and 768 px), style reset, long logo filenames, removal and focus return, font size controls, the fixed header and preview retention while editing. It covers offline PNG creation after the designer loads, invalid files, oversized inputs and unreadable designs. Language coverage includes URL navigation, translation key parity, counter spacing, and both static heads. The browser suite covers related keyword forms, grouped warnings, repeated keyword selection, individual link removal, alphabetical lists, bounded scrolling for 10,080 characters and 100 links, textarea growth and shrinkage, first load and reload, draft preservation, keyboard selection, stale results, footer dialogs and theme changes. Paste review, individual edits, mixed tags, preview, normalization and undo have browser coverage. The 320 px rules dialog was checked for keyboard scrolling, theme-aware overlays and overflow. Header fit, theme keyboard dismissal, About focus return, official link destination and generated metadata also have browser coverage. The main JavaScript bundle still exceeds Vite’s 500 kB warning threshold.
