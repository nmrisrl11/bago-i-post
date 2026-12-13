# Bago I-post — Project handoff

## Current state

The private repository has a working Vite scaffold and browser-only editor with synthetic rules, local JSON import, and a paste-to-copy flow. Local formatting, lint, unit, and Playwright commands are available. The production build includes the app and third-party license notices.

## Owner decisions and working defaults

- Folder is `bago-i-post` and display name is **Bago I-post**.
- First audience is El PatronHUB. The owner plans to polish the app, share it with the group, and use member feedback to prioritize updates.
- Lead with a browser-only plain-text checker and preserve drafts for search and readability.
- Stack is React, TypeScript, Vite, npm, Tailwind CSS v4, shadcn/ui with Radix, Zod, OXC, tailwind-lint, Vitest, and Playwright. React owns the single-screen state.
- Use a synthetic sample and local profile import until EPH rule redistribution is agreed. Keep uncertain links and outside shares in review.
- The editor uses the [Hashtag Check identity](brand.md) and supports Light, Dark, and System appearance. The release profile, production URL, launch metadata, CI, Git hooks, and deployment are pending.

## Where to pick up

1. Open the Bago I-post project folder and read the [agent instructions](../AGENTS.md), the [README](../README.md), and this handoff. Use the local todo at docs/todo.local.md to pick up the owner's current priorities.
2. Run the sample from the [README walkthrough](../README.md#try-the-sample-workflow) when starting work on the editor. Use the [development commands](development.md#local-workflow) for checks.
3. Extend the browser tests for successful profile imports, stale results after edits, and blocked clipboard access. Cover literal fragments and per-mode link settings in unit tests. Use the [MVP cases](mvp.md) for expected behavior.
4. Confirm the El PatronHUB profile and distribution before sharing a build with members. Once the deployment URL is known, connect the [social preview](../public/brand/social-preview.jpg) to the launch metadata. See the [implementation plan](implementation-plan.md) for release work.

## Last verification

On December 13, 2026, the branding update passed formatting, lint, the production build, four Vitest checks, and ten Playwright executions across desktop and emulated mobile Chromium. The icon review verified the manifest dimensions, ICO frames and maskable crop. A separate Chromium check delayed the primary font and verified that the fallback stayed in use after the download. Real-device editing checks remain open.
