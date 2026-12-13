# Bago I-post — Development and verification

## Local workflow

Use Node.js 24 or newer and run npm ci to install the project's pinned dependencies. On PowerShell, use `npm.cmd` if the `npm.ps1` shim is blocked.

| Command | Purpose |
| --- | --- |
| `npm install` / `npm ci` | Create or use the lockfile as appropriate |
| `npm run dev` | Local editing and browser preview |
| `npm run lint` / `npm run format:check` | Source and formatting checks |
| `npm run typecheck` | TypeScript verification |
| `npm run test` | Vitest unit tests |
| `npm run build` | Type check and build the static site to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run test:e2e` | Playwright workflow tests against the configured build preview |

Use `npm run lint:all` to run both Oxlint and tailwind-lint. Oxfmt handles formatting. Install the headless Chromium build with `npx playwright install chromium --only-shell` before the browser suite. Check `src/components/ui` and installed dependencies first. Compose existing controls before adding a new one. Use `npm run ui -- add <component>` for missing shadcn primitives. Review the diff for existing overrides, Lucide exports, the `@/lib/utils` import and unintended dependencies. Keep page layout in `src/components/layout` and draft-specific interactions in `src/features/editor`. The lockfile records the exact dependency graph.

If a refresh shows another project's tab title and an unstyled editor, check **Application → Service workers** in Chromium DevTools. A worker from a previous project can still control the same localhost port. Test with **Bypass for network**, then restore the setting. If that resolves the issue, use a different port or unregister the obsolete worker for that origin.

The npm overrides keep tailwind-lint's language service on patched PostCSS and selector parser versions. Recheck the lint command and advisory report when updating tailwind-lint. The browser checker uses no CSS parsing of member drafts.

## Editor and formatting

VS Code recommends the Oxc and Tailwind CSS extensions. Oxc formats on save using the checked-in config. Tailwind IntelliSense, shadcn, Oxfmt class sorting, and tailwind-lint use the same entry at src/styles/index.css.

Run npm run format to apply formatting and npm run format:check to verify it. Oxlint treats correctness findings as errors and checks React hooks and TypeScript. Use npm run lint:fix for eligible Oxlint fixes and npm run lint:tailwind:fix for Tailwind class fixes.

Keep build output, test reports, and local editor files out of Git. The Oxc configs also exclude generated files and reports. Oxfmt leaves project documentation, the lockfile, and bundled license text in their existing formats.

## Agent skills

Codex discovers the project skill set in .agents/skills. The Skills CLI records upstream commits and content hashes in skills-lock.json.

| Skill | When to use it |
| --- | --- |
| [load-project-context](../.agents/skills/load-project-context/SKILL.md) | Start or resume work from the maintained docs and source. |
| [frontend-design](../.agents/skills/frontend-design/SKILL.md) | Design a new screen or refine a layout within the approved brand. |
| [shadcn](../.agents/skills/shadcn/SKILL.md) | Add, compose, or troubleshoot the Radix-based UI primitives. |
| [vercel-react-best-practices](../.agents/skills/vercel-react-best-practices/SKILL.md) | Review React rendering, client performance, and bundle behavior. |
| [frontend-a11y](../.agents/skills/frontend-a11y/SKILL.md) | Review textarea labeling, keyboard navigation, focus, and finding announcements. |
| [emil-design-eng](../.agents/skills/emil-design-eng/SKILL.md) | Polish editor controls, feedback, and interactions. |
| [mobile-native](../.agents/skills/mobile-native/SKILL.md) | Review mobile viewport, input, scroll, and touch behavior. |
| [break-ui](../.agents/skills/break-ui/SKILL.md) | Exercise UI edge cases with synthetic long drafts, long tags, emoji, and empty states. |
| [fix-layout-shift](../.agents/skills/fix-layout-shift/SKILL.md) | Diagnose movement when fonts load or findings appear. |
| [sync-and-push](../.agents/skills/sync-and-push/SKILL.md) | Sync documentation and verify changes before preparing an authorized commit and push. |

From the repository root, list, restore, or update the project skill set.

~~~sh
npx skills@latest list --agent codex
npx skills@latest install --frozen-lockfile --agent codex
npx skills@latest update --project
~~~

Review updated skill files and the lockfile together. App dependencies are managed separately by npm.

## Current test coverage

[QR tests](../tests/e2e/qr.spec.ts) disconnect the browser after loading the designer, verify a branded PNG downloads without HTTP traffic and check the fixed header, retained preview, both export widths, style reset, filename shortening, focus after logo removal, invalid logos, unreadable colors and oversized payloads. [Writing tests](../tests/e2e/writing.spec.ts) cover template insertion, undo, topic suggestions and line numbers.

Vitest checks translation keys and placeholders across English and Filipino. [Language browser tests](../tests/e2e/language.spec.ts) cover history navigation, retained review and undo, narrow layouts, grapheme counts, static metadata and social artwork. Vitest covers normalization, literal fragments, link policies, whole-term variants, false positives and UTF-16 offsets, hashtag limits and modes, link findings and URL fragments, and profile validation. Playwright runs paste checks, per-match edits, custom tag insertion, post and comment previews, long draft wrapping, normalization comparisons, cancellation, clear, undo and the copy flow, keyboard mode changes, first load and reload, stale results, match selection, dialog focus, and theme behavior in desktop and mobile Chromium. [Clipboard scenarios](../tests/e2e/copy.spec.ts) simulate denied, missing and delayed clipboard access, check exact selection and focus return, and verify success feedback resets. The brand unit test checks SVG parity. Browser tests decode the logo and launcher icons and check the About mark. The theme tests cover favicon selection, system changes, manual overrides, selection and scrollbar colors, and restoring a saved theme before the editor loads.

## Release verification

- Unit-test keyword boundaries and phrases, punctuation, Unicode and offsets, hashtag counting and case, links in both modes, profile validation, and stable results.
- Cover built-in rules, check-to-edit staleness, hashtag insertion, and copy in browser tests. Test clipboard failure without losing the current draft.
- Manually verify typing, pasting, and zoom on mobile, plus keyboard focus and selection on desktop. Inspect the installed icon on iOS and Android for clipping. Confirm the active profile and caveats are clear to a first-time member.
- Before a live release, inspect the production assets and network activity using synthetic drafts. Verify the public bundle contains only approved profiles, metadata is correct, and a refresh behaves as described.
- The owner controls the deploy and Facebook announcement. The configured origin is `https://bago-i-post.vercel.app/`. Check both routes against the [SEO and asset map](../README.md#seo-and-assets) on the live host before sharing.
