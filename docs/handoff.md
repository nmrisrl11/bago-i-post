# Bago I-post — Project handoff

## Current state

The private repository has a working Vite scaffold and browser-only editor with synthetic rules, local JSON import, and a paste-to-copy flow. Local formatting, lint, unit, and Playwright commands are available. The production build includes the app and third-party license notices.

## Owner decisions and working defaults

- Folder is `bago-i-post` and display name is **Bago I-post**.
- First audience is El PatronHUB. The owner plans to polish the app, share it with the group, and use member feedback to prioritize updates.
- Lead with a browser-only plain-text checker and preserve drafts for search and readability.
- Stack is React, TypeScript, Vite, npm, Tailwind CSS v4, shadcn/ui with Radix, Zod, OXC, tailwind-lint, Vitest, and Playwright. React owns the single-screen state.
- Use a synthetic sample and local profile import until EPH rule redistribution is agreed. Keep uncertain links and outside shares in review.
- The editor uses a provisional speech-bubble mark. The final logo and icons, theme switching, release profile, production URL, metadata, CI, Git hooks, and deployment are pending.

## Where to pick up

1. Open the Bago I-post project folder and read the [agent instructions](../AGENTS.md), the [README](../README.md), and this handoff. Use the local todo at docs/todo.local.md to pick up the owner's current priorities.
2. Run the sample from the [README walkthrough](../README.md#try-the-sample-workflow) when starting work on the editor. Use the [development commands](development.md#local-workflow) for checks.
3. Use the [implementation plan](implementation-plan.md) and [MVP cases](mvp.md) to scope release work. Confirm the El PatronHUB profile and distribution before sharing a build with members.

## Last verification

On December 13, 2026, the documentation review verified 62 local links, the documented npm scripts, the example profile, the sample walkthrough, and the five direct Lucide Icon imports. The production build, four Vitest checks, and four Playwright executions passed during that review.
