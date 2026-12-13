# Bago I-post

**Check muna, then post.**

Bago I-post is a browser-based draft checker for Facebook groups. Write or paste a post or comment, review matches against the active group's rules profile, and copy your draft back to Facebook. The editor keeps your original wording in plain text, so posts can stay readable and searchable.

The core editor is ready to try locally with the included **Sample rules** profile. The first community release is pending.

## What you can do

| Feature | What it does |
| --- | --- |
| **Post and Comment modes** | Switch the checks to match what you're writing. The draft stays in the editor when you switch modes. |
| **Keyword review** | Find configured words, phrases, or literal fragments. Select a match in the review panel to jump to it in your draft. |
| **Official hashtags** | Search and insert tags from the active profile. Post mode checks the minimum number of distinct official tags and the total cap. |
| **Link review** | Flag URL-like text beginning with `https://`, `http://`, or `www.` when link review is enabled for the current mode. |
| **Local rules import** | Load a versioned group JSON file. A failed import gives an explanation and keeps the current profile active. |
| **Copy draft** | Copy the current plain text, including its spacing and line breaks. If the browser blocks clipboard access, the app selects the draft for manual copying. |
| **Theme** | Choose Light, Dark, or System. Both palettes use neutral backgrounds and teal focus and selection cues. System follows the device setting. |

## Try the sample workflow

1. Select **Post** and type `Any tips for organizing photos?` in **Your draft**.
2. Select **Check draft**. The review asks for an official hashtag.
3. Select **#ask** under **Official hashtags**, then select **Check draft** again. The review should say **No issues found in the published checks**.
4. Select **Copy draft** and paste the result where you want to use it. **Comment** mode skips the hashtag requirement.

Edits, mode changes, and profile changes clear the previous review. Run the check again when the draft is ready.

## Rules profiles and privacy

The bundled profile is synthetic. To check another group's guidance, select **Load rules** and choose a compatible JSON file of up to 250 KB. Confirm the loaded name beside the book icon in the header. The [v1 rules schema](docs/data-schema.md#example-profile) includes a synthetic JSON example to try.

El PatronHUB inspired the app. Its member-only rules profile is intended for local import once its distribution is agreed. See the [rules guide](docs/rules.md) for the verified policy notes, remaining link questions, and profile maintenance workflow.

Drafts and imported profiles stay in memory in the current browser tab. Reloading clears them. Your browser saves the theme preference locally. The checker works without a Facebook login, and you decide what to paste and publish. The checks cover plain text and the active profile. Attachments, Facebook share cards, link previews, and whether a tag suits the topic require human review. Group admins make the final moderation decisions.

## Run locally

Use **Node.js 24 or newer** and npm. From a local checkout:

~~~sh
npm ci
npm run dev
~~~

Open the URL printed by Vite. If PowerShell blocks the npm script shim, use `npm.cmd` in place of `npm`.

### Checks and production preview

| Command | Purpose |
| --- | --- |
| `npm run format:check` | Check Oxfmt formatting |
| `npm run lint:all` | Run Oxlint and Tailwind lint |
| `npm run typecheck` | Check TypeScript types |
| `npm test` | Run the Vitest unit suite |
| `npm run test:e2e` | Build the app and run Playwright in desktop and mobile Chromium projects |
| `npm run build` | Write the static production site to `dist/` |
| `npm run preview` | Serve the production build locally |

Install Playwright's browser binary once with `npx playwright install chromium --only-shell` before running its suite. The browser scenarios cover checking and revising a draft, copying it, switching modes, loading profiles, recovering from an invalid import, selecting matches, using footer dialogs, and restoring and switching themes. For editor setup, fix commands, and project-local Codex skills, see the [development guide](docs/development.md).

A static host can serve the build from `dist/`. Keep `dist/licenses/` with the published files. Deployment and automation are tracked as release work.

## Tech stack

| Area | Tools |
| --- | --- |
| App and build | React 19, TypeScript, Vite, and browser-local React state |
| Interface | Tailwind CSS v4, shadcn/ui with Radix, and Lucide |
| Rules and validation | TypeScript matchers and Zod for v1 profile imports |
| Fonts | Self-hosted Instrument Sans and IBM Plex Mono |
| Quality | Oxfmt, Oxlint, Tailwind lint, Vitest, and Playwright |

The [app](src/app.tsx) manages draft state, the active profile, and clipboard actions. The [layout components](src/components/layout) provide the header and footer. The [editor components](src/features/editor) handle drafting, hashtag selection, and review. The [rules modules](src/rules) validate profiles and check drafts independently of the UI. The [styles directory](src/styles) holds the Tailwind entry, shared tokens, and editor-specific styles.

## Documentation

| Guide | Start here for |
| --- | --- |
| [Documentation index](docs/README.md) | Full map of product, design, and engineering guides |
| [MVP](docs/mvp.md) and [implementation plan](docs/implementation-plan.md) | Member flow, acceptance cases, and release phases |
| [Rules guide](docs/rules.md) and [data schema](docs/data-schema.md) | Rule behavior and the import format |
| [Brand](docs/brand.md), [visual sheet](docs/brand-sheet.png), and [design system](docs/design-system.md) | Hashtag Check artwork, voice, typography, palette, and interface conventions |
| [Architecture](docs/architecture.md) and [development](docs/development.md) | Code layout, data flow, tooling, and checks |
| [Roadmap](docs/roadmap.md) and [handoff](docs/handoff.md) | Current status and release priorities |
| [Agent instructions](AGENTS.md) | Project conventions and skill selection |

## Ownership and license

Bago I-post is maintained by [Nomer Icban Israel](https://github.com/nmrisrl11). Its original software and documentation are available under the [MIT License](LICENSE). See [Third-party notices](THIRD_PARTY_NOTICES.md) for bundled fonts, adapted UI components, and installed agent skills.
