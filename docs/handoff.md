# Bago I-post — Project handoff

## Current state

The project has a working Vite scaffold, baseline checker, synthetic profile, and local JSON import. The production logo and favicon, El PatronHUB release profile, deployment, and Facebook sharing are pending. The checked reference projects were doombooth, pahina, and aniboop. Their documentation maps, feature boundaries, and verification guides informed this structure.

## Owner decisions and working defaults

- Folder is `bago-i-post` and display name is **Bago I-post**.
- First audience is El PatronHUB. The owner plans to polish the app, share it with the group, and use member feedback to prioritize updates.
- Lead with a browser-only plain-text checker and preserve drafts for search and readability.
- Stack is React, TypeScript, Vite, npm, Tailwind CSS v4, shadcn/ui with Radix, Zod, OXC, tailwind-lint, Vitest, and Playwright. React owns the single-screen state.
- Use a synthetic sample and local profile import until EPH rule redistribution is agreed. Keep uncertain links and outside shares in review.
- Preferred logo direction is a speech bubble and checkmark. Visual assets and the production URL are pending.

## Where to pick up

Start with [the development guide](development.md) and try the sample profile. Review the first release against [the implementation plan](implementation-plan.md). Use [the MVP cases](mvp.md) to decide when that path is ready. Confirm the EPH input profile and its distribution before sharing the release.
