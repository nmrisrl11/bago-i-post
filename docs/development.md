# Bago I-post — Development and verification

## Local workflow

Use Node.js 24 or newer and run npm ci to install the project's pinned dependencies. On PowerShell, use `npm.cmd` if the `npm.ps1` shim is blocked.

| Command | Purpose |
| --- | --- |
| `npm install` / `npm ci` | Create or use the lockfile as appropriate |
| `npm run dev` | Vite with local presence and Wrangler in one terminal |
| `npm run lint` / `npm run format:check` | Source and formatting checks |
| `npm run typecheck` | TypeScript verification |
| `npm run test` | Vitest unit tests |
| `npm run build` | Type check and build the static site to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run test:e2e` | Build and run editor tests in desktop and mobile Chromium |

Use `npm run lint:all` to run both Oxlint and tailwind-lint. Oxfmt handles formatting. Install the headless Chromium build with `npx playwright install chromium --only-shell` before the browser suite. Check `src/components/ui` and installed dependencies first. Compose existing controls before adding a new one. Use `npm run ui -- add <component>` for missing shadcn primitives. Review the diff for existing overrides, Lucide exports, the `@/lib/utils` import and unintended dependencies. Keep page layout in `src/components/layout` and draft-specific interactions in `src/features/editor`. The lockfile records the exact dependency graph.

If a refresh shows another project's tab title and an unstyled editor, check **Application → Service workers** in Chromium DevTools. A worker from a previous project can still control the same localhost port. Test with **Bypass for network**, then restore the setting. If that resolves the issue, use a different port or unregister the obsolete worker for that origin.

The npm overrides keep tailwind-lint's language service on patched PostCSS and selector parser versions. Recheck the lint command and advisory report when updating tailwind-lint. The browser checker uses no CSS parsing of member drafts.

## Git hooks and CI

In a local Git checkout, npm runs [the hook installer](../scripts/install-git-hooks.mjs) during preparation. Run `npm run prepare` to repair hooks after moving the checkout. The installer skips CI, production installs, Vercel and source archives.

[Lefthook](../lefthook.yml) runs three read-only checks in parallel on matching staged files. Oxlint checks scripts, Tailwind checks components and styles against src/styles/index.css, and Oxfmt checks formatting. Before a push, the app and Worker type checks run alongside Vitest. Run `npx --no-install lefthook validate` to check the configuration.

The [GitHub Actions workflow](../.github/workflows/ci.yml) runs on pull requests into main, pushes to main and manual dispatches. New commits cancel older runs for the same event and ref. Six jobs can run independently on Node 24. Lint, formatting, type checks and unit tests report separately. The editor job runs `npm run build:site` once, checks both localized pages, the static missing page and discovery files, then runs `npm run test:browser` with two Chromium workers. The presence job runs `npm run test:presence` with one worker because its tests share room membership and rate limits.

Each verification job restores npm downloads from the lockfile and installs with `npm ci`. The type job restores incremental compiler state from node_modules/.cache/typescript. The browser jobs cache Playwright's headless Chromium by version, OS and architecture. Each run generates a fresh dist directory. Failure traces and error reports expire after three days. Use synthetic test content. Pull requests and manual runs use no deployment credentials. No job deploys the Cloudflare Worker.

## Production deployment

[vercel.json](../vercel.json) disables Git deployments on every branch once the config reaches Vercel. Only pushes to main enter the production path in GitHub Actions. The editor job pulls project settings, runs the pinned Vercel CLI locally on the runner, and checks the static output against dist before testing. It archives only .vercel/output for one day. The production job waits for all six checks and deploys that artifact with --prebuilt. Missing credentials fail the production build. A manual workflow dispatch never publishes.

1. Use the existing nmrisrl/bago-i-post project. Run `vercel link --project bago-i-post` in a fresh checkout if you need its IDs. Keep .vercel and .env.local private. The [environment template](../.env.example) documents the optional local presence port, public Worker URL, optional public PostHog token and region, and CI variable names. Never put deployment credentials in a VITE_ variable.
2. Set **repository** [Actions secrets](https://github.com/nmrisrl11/bago-i-post/settings/secrets/actions) before the first main push. Copy orgId to VERCEL_ORG_ID and projectId to VERCEL_PROJECT_ID from .vercel/project.json. Create a [Vercel access token](https://vercel.com/account/tokens) scoped to the owning team for VERCEL_TOKEN. Keep the token in GitHub only. The CLI-generated VERCEL_OIDC_TOKEN is temporary and serves a different purpose.
3. Confirm profile distribution rights before release. After the first successful main run, check / and /fil/, the sitemap and the social preview. Verify that Vercel shows one deployment from Actions. Only hashed assets have immutable caching. Brand and icon paths revalidate after one hour.

### Production assets and caching

The [Vite configuration](../vite.config.ts) disables bulk copying from public/. Add new public assets to publicFiles only when they belong in the release. A missing approved asset fails the build. Keep the two localized pages, static 404, discovery files, icons, brand art, licensed fonts, notices and hashed JavaScript and CSS. Keep guides, raw profiles, tests, local reports, environment files and source maps out of dist/. The built-in profile is readable in the editor bundle. Redistribution permission remains [unconfirmed](todo.md#eph-redistribution).

[Cache rules](../vercel.json) give hashed assets one immutable year and stable image URLs one hour. HTML, the manifest and discovery files revalidate on each visit. Verify both language paths, a favicon, the manifest and one hashed chunk with HTTP HEAD after deployment. Vite preview does not apply Vercel headers. Compare the sum of all initial scripts including module preloads when measuring a release. Check that the designer loads only after opening QR.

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

[Action tests](../tests/unit/actions.test.ts) check PostHog payloads, privacy signals, production restrictions and handling of blocked requests. Vitest checks translation keys and placeholders across English and Filipino. [Language browser tests](../tests/e2e/language.spec.ts) cover history navigation, retained review and undo, narrow layouts, grapheme counts, static metadata and social artwork. Vitest covers normalization, literal fragments, link policies, whole-term variants, false positives and UTF-16 offsets, hashtag limits and modes, link findings and URL fragments, and profile validation. Playwright runs paste checks, per-match edits, custom tag insertion, post and comment previews, long draft wrapping, normalization comparisons, cancellation, clear, undo and the copy flow, keyboard mode changes, first load and reload, stale results, match selection, dialog focus, and theme behavior in desktop and mobile Chromium. [Clipboard scenarios](../tests/e2e/copy.spec.ts) simulate denied, missing and delayed clipboard access, check exact selection and focus return, and verify success feedback resets. The brand unit test checks SVG parity. Browser tests decode the logo and launcher icons and check the About mark. The saved-theme test blocks the app script and verifies that the recovery page appears without mounting the draft field. The hosted presence simulation stubs Vercel’s analytics script and serves the built assets from disk. The theme tests cover favicon selection, system changes, manual overrides, selection and scrollbar colors, and restoring a saved theme before the editor loads.

## Release verification

- Unit-test keyword boundaries and phrases, punctuation, Unicode and offsets, hashtag counting and case, links in both modes, profile validation, and stable results.
- Cover built-in rules, check-to-edit staleness, hashtag insertion, and copy in browser tests. Test clipboard failure without losing the current draft.
- Manually verify typing, pasting, and zoom on mobile, plus keyboard focus and selection on desktop. Inspect the installed icon on iOS and Android for clipping. Confirm the active profile and caveats are clear to a first-time member.
- Before a live release, inspect the production assets and network activity using synthetic drafts. Verify the public bundle contains only approved profiles, metadata is correct, and a refresh behaves as described.
- The owner controls the deploy and Facebook announcement. The configured origin is `https://bago-i-post.vercel.app/`. Check both routes against the [SEO and asset map](../README.md#seo-and-assets) on the live host before sharing.

## Local presence

See the [local stress results and free-tier estimates](presence-audit.md). Use Node 24 for the local Worker. Run `npm run typecheck` for both TypeScript projects. Run `npm run test:presence` for isolated tests with Wrangler on 8788 and Vite on 5178. The test Worker accepts 20 unique sessions to exercise overflow with visitor 21. The traffic tests use an isolated Worker so they do not consume the development room’s limits. The suite exercises repeated session upgrades, excessive heartbeats, intermittent failures, separate browser profiles, duplicate tabs, pasted URLs after hiding the original tab, connection handover, codename retention, keyboard focus, Filipino at 320 px, idle and offline recovery, dropped sockets, origin checks and invalid messages. For manual testing use the [single-command setup](../README.md#try-live-presence-locally). No account credentials are needed.

## Hosted presence

Presence is off by default. The production build accepts a public `VITE_PRESENCE_URL` such as `wss://presence.example.com/presence`. Use a lowercase DNS hostname with the default TLS port and exactly `/presence`. Credentials, query strings, fragments and other paths disable the client. The [endpoint check](../src/lib/presence-endpoint.ts) also requires the canonical origin from [content.ts](../src/data/content.ts). Previews and local builds served on loopback stay disconnected. Development ignores the hosted URL.

1. Run `npm run test:presence`. The [hosted tests](../tests/presence/hosted.spec.ts) build into temp, serve files from disk under the production origin and intercept WebSockets. No remote service is needed. The local Wrangler commands override the production allowlist for ports 5173 and 5178 separately.
2. Confirm the Cloudflare account, Worker hostname and rollout with the owner. Review [wrangler.jsonc](../wrangler.jsonc), including the production origin, SQLite room migration and both rate limits. Check the bundle with `npx --no-install wrangler deploy --dry-run`. Only after approval, verify the selected account with `npx --no-install wrangler whoami` and deploy with `npx --no-install wrangler deploy`. GitHub Actions deploys only the site.
3. Leave the site setting unset during verification. Check HTTPS `/health`, rejected foreign origins and a successful production-origin upgrade using synthetic sessions. Confirm roster recovery, shared-network limits, CPU, duration and account usage against the [audit](presence-audit.md). Keep session keys and protocol headers out of logs.
4. After owner approval, set `VITE_PRESENCE_URL` in the Vercel Production environment before the next gated main build. Actions pulls production settings before building. Check both routes, Privacy, duplicate tabs, offline editing and recovery on the live site.
5. To roll back, remove the variable and rebuild through the same release process or restore the previous disabled site build. Existing tabs need a reload to pick up the change.

## Release smoke checks

After the gated deployment, open both language routes and inspect the original HTML for the verification tag and absolute share image URL. Check that missing paths under both routes return HTTP 404 and link back to the right language. Use a synthetic draft to verify recovery and inspect analytics traffic. Vercel should receive only canonical page views. Follow the [PostHog checks](analytics.md) for action counts. Confirm receipt in Vercel and ownership in Search Console separately. The local preview does not send analytics.
