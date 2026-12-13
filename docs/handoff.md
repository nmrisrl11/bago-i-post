# Bago I-post — Project handoff

## Current state

The private repository has a working Vite scaffold and browser-only editor with synthetic rules, local JSON import, and a paste-to-copy flow. Local formatting, lint, unit, and Playwright commands are available. The production build includes the app and third-party license notices.

The inset workspace combines drafting and review. Shared header and footer components live in `src/components/layout`. Draft controls and results live in `src/features/editor`. Check existing shadcn primitives in `src/components/ui` before adding controls.

## Owner decisions and working defaults

- Folder is `bago-i-post` and display name is **Bago I-post**.
- First audience is El PatronHUB. The owner plans to polish the app, share it with the group, and use member feedback to prioritize updates.
- Lead with a browser-only plain-text checker and preserve drafts for search and readability.
- Stack is React, TypeScript, Vite, npm, Tailwind CSS v4, shadcn/ui with Radix, Zod, OXC, tailwind-lint, Vitest, and Playwright. React owns the single-screen state.
- Use a synthetic sample and local profile import until EPH rule redistribution is agreed. Keep uncertain links and outside shares in review.
- The [Hashtag Check identity](brand.md) pairs a cream logo tile with neutral light and dark surfaces. Teal marks focus and selection. System follows the device setting.
- The release profile, production URL, launch metadata, CI, Git hooks, and deployment are pending.

## Where to pick up

1. Open the Bago I-post project folder and read the [agent instructions](../AGENTS.md), the [README](../README.md), and this handoff. Review the [release checklist](todo.md). Local maintainer notes stay in `docs/todo.local.md`.
2. Run the sample from the [README walkthrough](../README.md#try-the-sample-workflow) when starting work on the editor. Use the [development commands](development.md#local-workflow) for checks.
3. Extend the browser tests for blocked clipboard access. Cover literal fragments and per-mode link settings in unit tests. Use the [MVP cases](mvp.md) for expected behavior.
4. Confirm the El PatronHUB profile and distribution before sharing a build with members. Once the deployment URL is known, connect the [social preview](../public/brand/social-preview.jpg) to the launch metadata. See the [implementation plan](implementation-plan.md) for release work.

## Last verification

On December 13, 2026, the inset editor passed the production build, four Vitest checks and 16 Playwright executions across desktop and emulated mobile Chromium. The browser suite covers local profile imports, draft preservation, keyboard selection, stale results, footer dialogs and theme changes. Checked both themes for horizontal overflow with findings at 320, 390, 768 and 1440 px. Real-device editing checks remain open.
