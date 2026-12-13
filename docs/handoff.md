# Bago I-post — Project handoff

## Current state

As of December 13, 2026, `main` and `origin/main` were at `e5c21a9`. The [follow-up run](https://github.com/nmrisrl11/bago-i-post/actions/runs/49092707362) passed all seven jobs and reused the npm, TypeScript and Chromium caches. Vercel recorded one CLI production deployment per push. The [English](https://bago-i-post.vercel.app/) and [Filipino](https://bago-i-post.vercel.app/fil/) editors are live. The community announcement is still pending.

The [presence experiment](development.md#local-presence) runs locally with `npm run dev`. Active tabs on the same origin share a connection and a temporary Filipino codename. Test with a private window to see a second visitor. Production builds omit the socket client unless a secure endpoint is configured. The [rollout guide](development.md#hosted-presence) covers activation and rollback. The [Cloudflare Worker](presence-audit.md#hosted-verification) is live. The owner approved the controlled rollout and Vercel Production now has the Worker URL. The local experiment shares a roster without broadcasting cursor movements.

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
- The app bundles [EPH revision 2](../src/lib/rules/eph.json) with 52 listed terms, 43 app-added forms and 70 official tags. Confirm redistribution before public release. The owner requested no-link warnings in both modes. Confirm the policy before distribution.
- The [Message Check identity](brand.md) pairs a white porcelain speech bubble on a black tile with neutral light and dark surfaces. Tabs and focus use neutral tones. Dialogs use tinted backdrops without blur. View rules separates keywords and hashtags into searchable lists. System follows the device setting. SVG favicons track the active theme. The flat React mark in About is ready for future animation.
- [Lefthook and GitHub Actions](development.md#git-hooks-and-ci) are configured. The Vercel project is linked and the owner added all three repository secrets. Check [release verification](todo.md#first-community-release) for hosted CI, deployment and profile review status.

## Where to pick up

**Controlled rollout** · The [hosted audit](presence-audit.md#durable-object-telemetry) confirmed both rate limits, recovery and delayed Durable Object metrics. The Vercel Production setting takes effect in the next gated build. Verify both language routes, privacy disclosures, duplicate tabs and offline recovery after deployment. See the [rollout and rollback guide](development.md#hosted-presence). GitHub Actions deploys only the static site.

1. Open the Bago I-post project folder and read the [agent instructions](../AGENTS.md), the [README](../README.md), and this handoff. Review the [release checklist](todo.md). Local maintainer notes stay in `docs/todo.local.md`.
2. Run the sample from the [README walkthrough](../README.md#try-the-sample-workflow) when starting work on the editor. Use the [development commands](development.md#local-workflow) for checks.
3. Test [QR exports](../README.md#make-a-qr-code) at 512 and 768 px with physical cameras and printed copies. Review Filipino wording and long-draft navigation in both modes at phone widths. Test paste, selection and the native Copy menu on physical devices. Verify installed icons on iOS and Android. Use the [MVP cases](mvp.md) for expected behavior.
4. Confirm the El PatronHUB profile and distribution before sharing a build with members. Verify both language pages and the [social preview](../public/brand/social-preview.jpg) on bago-i-post.vercel.app after future deployments. See the [implementation plan](implementation-plan.md) for release work.
5. Finish with bundle analysis, offline support and cache behavior. The bilingual build is about 606 kB of minified JavaScript before compression. The QR designer loads separately at about 61 kB gzipped.

## Last verification

The [first hosted run](https://github.com/nmrisrl11/bago-i-post/actions/runs/49092338913) passed all six checks and deployed fbbcf20 once through the CLI. Both language pages returned their localized titles and canonical URLs. The shared JPEG, sitemap, robots.txt, llms.txt and web manifest returned HTTP 200. The hashed script had a one-year immutable cache policy. Physical-device checks and approval to share with the group remain open.

On December 13, 2026, the updated editor passed the production build, 17 Vitest checks and 68 Playwright cases across desktop and emulated mobile Chromium. Two simulated hosted tests covered reconnects and private editing at 320 and 1280 px. Both language pages now resolve font preload URLs before localization. Sixteen [local presence tests](presence-audit.md) covered network and session throttling, backoff, overflow recovery with a 21st visitor, clean disconnects, storage recovery, pasted links from hidden tabs, cross-tab handover, codename retention, roster scrolling, offline and socket recovery, foreign origins and unsupported messages. The QR suite covers both export widths (512 and 768 px), style reset, long logo filenames, removal and focus return, font size controls, the fixed header and preview retention while editing. It covers offline PNG creation after the designer loads, invalid files, oversized inputs and unreadable designs. Physical camera and print checks are pending. Language coverage includes URL navigation, translation key parity, counter spacing, and both static heads. The browser suite covers related keyword forms, grouped warnings, repeated keyword selection, individual link removal, alphabetical lists, bounded scrolling for 10,080 characters and 100 links, textarea growth and shrinkage, first load and reload, draft preservation, keyboard selection, stale results, footer dialogs and theme changes. Paste review, individual edits, mixed tags, preview, normalization and undo have browser coverage. The 320 px rules dialog was checked for keyboard scrolling, theme-aware overlays and overflow. Header fit, theme keyboard dismissal, About focus return, official link destination and generated metadata also have browser coverage. The main JavaScript bundle still exceeds Vite’s 500 kB warning threshold. Real-device editing checks remain open.
