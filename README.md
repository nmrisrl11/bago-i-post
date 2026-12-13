![Bago I-post — Check first. Post with confidence. Review flagged words, links and hashtags.](public/brand/og-image.jpg)

# Bago I-post

Bago I-post is a browser-based draft checker for Facebook groups. Write or paste a post or comment, review matches against El PatronHUB’s built-in checks, and copy your draft back to Facebook. The editor keeps your original wording in plain text, so posts can stay readable and searchable.

Open the [English](https://bago-i-post.vercel.app/) or [Filipino](https://bago-i-post.vercel.app/fil/) editor and paste a draft. El PatronHUB checks are active immediately. The community announcement is pending.

## Why we built Bago I-post

A helpful answer is easier to find when people can search for the words they would normally type. Replacing letters with numbers or symbols to get around a rule can make posts and comments harder to read, especially for someone new to the topic.

Bago I-post helps members spot potential issues, rephrase a sentence in their own words, and choose a relevant official hashtag. Clear wording and consistent tags help the next person find the discussion. The **About** dialog explains this goal and links to the [public source code](https://github.com/nmrisrl11/bago-i-post). **Review** and **View rules** link to the group’s latest guidance on Facebook in a new tab.

## What you can do

| Feature | What it does |
| --- | --- |
| **English and Filipino** | Choose the language in the header. The English page is at `/` and Filipino is at `/fil/`. Switching languages keeps the draft, review and last undoable edit in the current tab. |
| **QR code** | Open the header tool, enter a link or text and download a verified PNG. Add a title, caption or logo on your device. |
| **Post templates** | Choose a starting point for a question, tip or recommendation request. The template goes below existing text and can be undone. |
| **Character count** | The count below the text includes spaces, line breaks and emoji. Long drafts scroll inside the field while the counter stays visible. There is no character limit. |
| **Post and Comment modes** | Switch the checks to match what you're writing. The draft stays in the editor when you switch modes. |
| **Keyword review** | Open **View rules** to browse the profile. Pasting checks the draft automatically. The checker flags 52 listed terms and 43 related forms. Related forms are extra warnings from the app. Select a match in Review to jump to it and rephrase it yourself. |
| **Official hashtags** | Choose from up to three suggestions based on words in your post. Search the 70 official tags or type a custom tag in the same field. The picker reserves room for required official tags. Post mode checks the minimum number of distinct official tags and the total cap. |
| **Link review** | Flag HTTP(S), www and common bare domains according to each mode’s policy. In Post and Comment, `example.com` is flagged while `example[.]com` and `example . com` are left alone. Remove individual links on request. |
| **Draft tools** | Preview the exact text, confirm spacing and duplicate post tag cleanup with **Normalize**, or clear the draft. **Undo** restores the last tool edit before further editing. |
| **Copy draft** | Copy the current plain text, including its spacing and line breaks. The button shows **Copied** on success. If automatic copying is unavailable, **Copy manually** opens with the exact draft selected. |
| **Theme** | Choose Light, Dark, or System. Both palettes use neutral backgrounds, focus outlines and text selection. System follows the device setting. The flat tab icon follows the active theme in browsers that support SVG favicons. |

## Make a QR code

Open **QR code** beside **View rules**. Paste only what someone should read when they scan it. The tool opens empty and leaves the editor alone. Add an optional title or caption. In **Content**, set the title size (32–80 px) and caption size (24–60 px). **Style** offers preset and custom colors. Reset style restores the default color and corner rounding. **Logo** accepts a PNG, JPEG or WebP up to 5 MB. The logo is cropped to a centered square. Adjust its size and rounding, select the thumbnail to replace it or use the trash button to remove it. Long filenames are shortened for display only.

Download at the default width of 512 px or choose 768 px for a larger PNG. Font sizes use a 1024 px reference width and scale with the export. The menu shows the exact dimensions including the title and caption. The last verified preview stays visible while you edit.

**Download PNG** becomes available when the app reads back the original text from the image. If verification fails, try a darker color, a smaller logo or shorter text. The limit is 1,200 UTF-8 bytes. Scan the exported image with your phone before distributing it. Anyone with the image can read its content.

The browser loads the QR tools on first use. Generation, verification and download run locally. No image or link is sent to a QR service. Closing the dialog clears its contents.

## When automatic copying is unavailable

In **Copy manually**, press **Ctrl+C** on Windows or **Command+C** on macOS. On a phone, touch and hold the selected text and choose **Copy**. If you lose the selection, use **Select all**. The field is read-only. **Back to draft** closes the dialog and leaves the original draft intact.

## Preview and Normalize

**Preview** shows your exact text in a Facebook-style group post or comment bubble. The group and author icons are placeholders. Hashtags are highlighted for readability. Facebook may wrap the lines differently. Preview stays in the browser and never posts or fetches a link.

**Normalize** shows a proposed cleanup. Switch between **Original** and **Cleaned up** to compare the two versions.

- Both modes trim each line, collapse runs of spaces and tabs to one space, remove blank lines at the edges and keep at most one blank line between paragraphs. Check any intentional indentation before applying.
- Posts keep the first spelling of a repeated hashtag. For example, `Hi    there #Ask #ask` becomes `Hi there #Ask`. Comments keep both tags. URL fragments stay intact.
- **Cancel** leaves the draft alone. **Apply changes** uses the cleaned text and runs the checks again. **Undo** restores the previous draft until another edit or a mode change. If nothing needs cleaning, the dialog explains why.

## Try the sample workflow

1. Select **Post** and type `Any tips for organizing photos?` in **Your draft**.
2. Select **Check draft**. The review asks for an official hashtag.
3. Select **#ask** under **Official hashtags**. Adding the tag runs the checks again. The review should say **No issues found in the published checks**.
4. Select **Copy draft** and paste the result where you want to use it. **Comment** mode skips the hashtag requirement.

Typing or switching modes after a check hides the previous findings and prompts you to check again. Pasting and applying draft tools run a fresh check on nonempty text. Run the check again when the draft is ready.

## Rules profiles and privacy

Check the latest rules and guidelines before sharing. **View rules** shows the built-in list and its review date. Updates require a new build. See the [rules guide](docs/rules.md) for maintenance and distribution notes.

Drafts stay in memory in the current browser tab. Reloading clears them. Your browser saves the theme preference locally. The checker works without a Facebook login, and you decide what to paste and publish. The checks cover plain text and the active profile. Attachments, Facebook share cards, link previews, and whether a tag suits the topic require human review. Group admins make the final moderation decisions.

### If a page won’t open

An outdated link offers a way back to the draft checker. If the page fails to open, choose **Try again**. If the editor stops while you’re writing and shows your draft, you can select and copy it or retry with the same text and mode. Retry clears the previous review and undo history. Copy any text you need before reloading the tab.

### Visits and actions

On the production site, Vercel Web Analytics counts visits to the English and Filipino pages. The [page view filter](src/lib/analytics.ts) removes query strings and fragments and rejects other paths and custom events. Drafts, findings and clipboard contents stay out of analytics. The online count uses a separate service.

PostHog counts [ten actions](docs/analytics.md#events) on the production site. These include checks started by pasting or pressing **Check draft**, successful clipboard writes and manual copy prompts. Each event uses a fresh random ID. The app sends no draft text, search terms, tag values or QR content to PostHog. The app skips capture when Global Privacy Control or Do Not Track is enabled. Local development and preview work without a project token.

On December 13, 2026, a [live test](docs/handoff.md#last-verification) across both language pages confirmed that PostHog recorded each of the ten actions once. All four dashboard insights matched the test.

## Run locally

Use **Node.js 24 or newer** and npm. From a local checkout:

~~~sh
npm ci
npm run dev
~~~

Open the URL printed by Vite. If PowerShell blocks the npm script shim, use `npm.cmd` in place of `npm`.

### Online count

When enabled, the footer shows active visitors under temporary names. The presence service uses IP addresses and session codes to limit connections. Only your temporary name and avatar appear to others. Draft text stays in the editor. The count disappears when the service is unavailable.

### Try live presence locally

`npm run dev` starts Vite and the local Cloudflare Worker together. Press Ctrl+C once to stop both. Open [English](http://127.0.0.1:5173/) and [Filipino](http://127.0.0.1:5173/fil/) in two visible windows. Select the online count beside the footer slogan. Sharing a connection requires Web Locks and BroadcastChannel. Without them, tabs connect independently. Duplicating the tab or pasting the same address into a fresh tab in the same browser profile should show one visitor with the same Filipino codename and geometric avatar. Open a private window to simulate another visitor. A hidden or idle tab hands the connection to another active tab. After two minutes without activity, the visitor drops out if no other tab is active.

If the room is full or the local service is unavailable, the count disappears. You can keep editing while the app retries automatically with longer, randomized waits. See [connection limits](docs/presence-audit.md#connection-limits).

Local presence runs without a Cloudflare login. Use `npm run dev:web` for Vite alone. The live site enables presence. Builds without the production endpoint keep it off. See [local testing](docs/development.md#local-presence) and [hosted rollout and rollback](docs/development.md#hosted-presence).

### Checks and production preview

Local installs set up [Lefthook](lefthook.yml) for staged checks and pre-push verification. [GitHub Actions](.github/workflows/ci.yml) runs independent quality, editor and presence checks. Only a push to main that passes every check can trigger [production deployment](docs/development.md#production-deployment) through Actions. See [Git hooks and CI](docs/development.md#git-hooks-and-ci) for caches, commands and failure reports.

| Command | Purpose |
| --- | --- |
| `npm run format:check` | Check Oxfmt formatting |
| `npm run lint:all` | Run Oxlint and Tailwind lint |
| `npm run typecheck` | Check app and Worker types |
| `npm test` | Run the Vitest unit suite |
| `npm run test:e2e` | Build the app and run Playwright in desktop and mobile Chromium projects |
| `npm run test:presence` | Run the isolated local presence suite |
| `npm run build` | Write the static production site to `dist/` |
| `npm run preview` | Serve the production build locally |

Install Playwright's browser binary once with `npx playwright install chromium --only-shell` before running its suite. The [recovery tests](tests/e2e/recovery.spec.ts) cover missing pages, failed scripts and interrupted drafts. The browser suite also covers checking drafts, recovering from denied clipboard writes, switching modes, reloading rules, selecting matches, comparing cleanup changes, canceling edits, undoing changes, and using the footer and theme controls. The [release review](docs/release-review.md) covers enlarged text, reduced motion, stale announcements and long drafts. See the [release checklist](docs/todo.md) for installed iPhone and production checks. For editor setup, fix commands, and project-local Codex skills, see the [development guide](docs/development.md).

A static host can serve the build from `dist/`. Keep `dist/licenses/` with the published files. GitHub Actions deploys the tested static files to Vercel. The presence Worker stays outside this deployment.

## Tech stack and tools

| Area | Tools |
| --- | --- |
| App and build | React 19, TypeScript 7, Vite 8, Node.js 24+ and npm |
| Languages | i18next and react-i18next with English and Filipino JSON resources and URL-based language detection |
| Interface | Tailwind CSS v4, shadcn/ui with Radix, and Lucide |
| Rules and validation | TypeScript matchers and Zod for the built-in v1 profile |
| Fonts | Self-hosted Instrument Sans and IBM Plex Mono |
| QR codes | qrcode generates the image on a canvas. jsQR checks the result in a Web Worker. |
| Online count | Cloudflare Workers, Durable Objects and WebSockets. Wrangler and concurrently run the local services. |
| Quality | Oxfmt, Oxlint, tailwind-lint, Vitest, Playwright and Lefthook |
| Delivery | GitHub Actions, Vercel CLI and Vercel static hosting |
| Page views and discovery | Vercel Web Analytics, Google Search Console verification and generated discovery files |
| Action counts | Direct HTTP requests to PostHog without an SDK. Four SQL insights summarize activity over a rolling 30 days. |

The [content file](src/data/content.ts) connects the [English](src/data/locales/en.json) and [Filipino](src/data/locales/fil.json) resources to react-i18next, localized page metadata and the install manifest. See [language and discovery](docs/architecture.md#language-and-discovery) for the URL and translation conventions. The [app](src/app.tsx) manages draft state and the active profile. The [clipboard hook](src/hooks/use-copy-to-clipboard.ts) handles copy requests and transient feedback. The [layout components](src/components/layout) provide the header and footer. The [editor components](src/features/editor) handle drafting, hashtag selection, and review. The [rules modules](src/lib/rules) validate profiles and check drafts independently of the UI. The [styles directory](src/styles) holds the Tailwind entry, shared tokens, and editor-specific styles.

## SEO and assets

Run `npm run build` to generate the files in `dist/`. Run `npm run preview` and open the paths below on the preview server. Use **View page source** to inspect the localized head. Vite writes these files at build time. The host serves static files without running the generator on each visit.

| Where to look | Source |
| --- | --- |
| `/` and `/fil/` → `dist/index.html` and `dist/fil/index.html` | [HTML template](index.html), [localized head](src/lib/page-head.ts) and [Vite plugin](vite.config.ts) generate titles, descriptions, keywords, canonical and alternate links, social tags, Search Console verification and JSON-LD. |
| Missing URLs → `dist/404.html` | The [missing page](src/lib/missing-page.ts) points visitors back to the matching language. The host should return HTTP 404 for unknown pages. |
| `/robots.txt`, `/sitemap.xml`, `/llms.txt` and `/site.webmanifest` | [Discovery files](src/lib/discovery.ts) and [manifest definition](src/data/content.ts) supply these responses in development and emit them at the build root. |
| `/brand/og-image.jpg`, `/brand/logo.webp` and install icons | [Share image](public/brand/og-image.jpg), [header logo](public/brand/logo.webp), [icons](public/icons) and [favicon variants](docs/brand.md#flat-mark-and-theme-switching) ship from `public/`. |

## Documentation

| Guide | Start here for |
| --- | --- |
| [Documentation index](docs/README.md) | Full map of product, design, and engineering guides |
| [MVP](docs/mvp.md) and [implementation plan](docs/implementation-plan.md) | Member flow, acceptance cases, and release phases |
| [Rules guide](docs/rules.md) and [data schema](docs/data-schema.md) | Rule behavior and the profile format |
| [Brand](docs/brand.md), [visual sheet](docs/brand-sheet.png), and [design system](docs/design-system.md) | Porcelain Message Check artwork, voice, typography, palette, and interface conventions |
| [Architecture](docs/architecture.md) and [development](docs/development.md) | Code layout, data flow, tooling, and checks |
| [Analytics](docs/analytics.md) | Action definitions, privacy controls, dashboard queries and production verification |
| [Roadmap](docs/roadmap.md) and [handoff](docs/handoff.md) | Current status and release priorities |
| [Agent instructions](AGENTS.md) | Project conventions and skill selection |

## Ownership and license

Bago I-post is maintained by [Nomer Icban Israel](https://github.com/nmrisrl11). Its original software and documentation are available under the [MIT License](LICENSE). Keep the copyright and permission notice with copies or substantial portions of the software. The production build includes the license at `/licenses/bago-i-post.txt`.

The project license does not grant rights to third-party material. See [Third-party notices](THIRD_PARTY_NOTICES.md) for fonts, components, skills and group content. Permission to redistribute the El PatronHUB lists remains unconfirmed. Use a synthetic or separately authorized profile for your own distribution.

When reporting a problem, use a fictional draft. Leave real posts, private guides, credentials and identifying screenshots out of public issues and pull requests.
