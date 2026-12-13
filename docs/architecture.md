# Bago I-post — Architecture

## Stack

React and TypeScript provide the editor and results interface. Vite produces a static build. Use npm, Tailwind CSS v4 through its Vite plugin, and shadcn/ui Radix Nova primitives. The header pairs the porcelain Message Check WebP with live text. The shared theme defines review accents. Zod validates the built-in profile, Lucide supplies interface icons, and Fontsource serves the brand fonts locally. Vitest tests the checker and Playwright tests the browser flow. GitHub Actions gates [Vercel production deployments](development.md#production-deployment) on all six checks. Figma is the design workspace when visual mockups are needed.

## Source layout

```text
src/
  main.tsx           React entry point and production analytics
  i18n.ts            react-i18next setup, path detection and history navigation
  data/locales/      English and Filipino translation resources
  data/codenames.ts  Shared Filipino names for presence
  data/content.ts    Shared product identity, metadata, copy, guide links and manifest definition
  app.tsx       Shell, active profile, editor mode, and composition
  components/brand/  Flat MessageCheck SVG with targetable tile, bubble and check
  components/layout/  AppHeader with View rules, QR code, language and theme, AppFooter with About, How it works and Privacy
  components/ui/  Reusable shadcn primitives
  features/editor/  DraftEditor, DraftTools, DraftPreview, HashtagPicker, ReviewPanel and RulesGuide
  features/presence/  Optional online count, roster and avatars
  features/qr/  Standalone QR designer, image rendering and local verification
  hooks/        Reusable browser interactions including useCopyToClipboard
  lib/analytics.ts   Canonical Vercel page views and optional PostHog actions
  lib/discovery.ts   Generated site files and localized HTML
  lib/missing-page.ts  Static missing page and inline recovery styles
  lib/presence-*.ts  Session coordination and shared protocol
  lib/rules/    Profile types, validation, matching, and the built-in EPH profile
  styles/
    index.css   Tailwind entry point, global defaults, and editor component styles
    tokens.css  Brand tokens and Tailwind theme mappings
    error-page.css   Standalone recovery layout
    browser.css  Page canvas and selection styles
    scrollbars.css  Page and draft scrollbar styles
    fonts.css   Self-hosted font faces and loading behavior
presence/worker.ts  Cloudflare Worker and room
tests/
  presence/     Session, traffic, rate limit and recovery scenarios
  unit/         Rules, languages, brand, analytics and presence configuration
  e2e/          Member workflow and recovery
```

The clipboard hook exposes `copy(text)`, `state` and `reset()`. It reports only the current request’s outcome to the editor callback, which counts successful writes and manual copy prompts separately. Call copy only from a user action. Reset when editing or switching modes so a late permission decision cannot replace current feedback. CopyDraftButton handles the read-only manual copy dialog. The hook never reads the clipboard.

DraftPreview uses the checker’s hashtag ranges to style the original text without parsing HTML. DraftTools reads the cleaned text and change summary from planNormalization only while the Normalize dialog is mounted.

Extract feature components as the interface grows. Keep the rule engine and profile validator independent of React.

Use [src/data/content.ts](../src/data/content.ts) as the single entry point for static app content. Vite fills the head placeholders in index.html and serves or emits site.webmanifest from the same values. Keep rule data in the validated profile. Official guidance links are keyed by profile ID and open only on user navigation, without a referrer or draft data.

## Data flow

1. The user enters draft text and selects a mode.
2. The interface passes the current draft, mode, and profile to `checkDraft(text, mode, profile)`.
3. The checker returns findings with IDs, translation keys, optional source IDs, and optional text ranges. The picker uses `draftTags(text)` to count tags and reserve official slots.
4. Typing or changing mode invalidates the result and drops the undo snapshot. Paste and explicit edits recheck nonempty text.
5. Explicit actions select or replace an occurrence, insert a tag, remove a link, apply previewed normalization, clear, undo or copy. One previous draft is held in memory for undo. Keep those effects in the UI layer.

App owns the draft and mode. Editor owns the review, undo snapshot and search query. Vite loads the rules module when reading its configuration. It injects the validated, sorted profile into the editor and keeps Zod out of browser JavaScript. Keep data and result formats independent of React.

## Privacy and deployment

Drafts stay local and in memory in the first release. A reload clears them. The public host serves the site, fonts and bundled profile. [EPH redistribution permission](todo.md#eph-redistribution) remains unconfirmed. A review of the production build should confirm that draft text stays out of requests and that only intended rules ship. Keep authentication and a hosted database for a later, owner-approved admin workflow.

The theme preference is stored locally under `bago-i-post-theme`. The document head restores an explicit preference before the stylesheet paints. CSS follows the system preference when System is selected or storage is unavailable. The head selects the corresponding flat SVG favicon before the editor loads and watches the root theme and device preference for changes. The manifest declares the install icons separately. The stylesheet link uses Vite's `?direct` request in development so the response is served as CSS. The production build rewrites it to a hashed CSS asset.

## Language and discovery

English uses `/` and Filipino uses `/fil/`. The [i18next setup](../src/i18n.ts) reads the path with i18next-browser-languagedetector and falls back to English. Resources ship with the app. The language control changes the URL through browser history and calls i18next without reloading React. Back and Forward detect the language again. The URL contains no draft data. Only the theme is persisted in local storage.

- Use [content.ts](../src/data/content.ts) for the product name, shared slogan, language names, paths and URLs. Add each interface message to [en.json](../src/data/locales/en.json) and [fil.json](../src/data/locales/fil.json). Use `useTranslation()` in components and let React escape text. Use i18next interpolation, context and plural forms for sentences that depend on values. Include accessible names and errors. Keep Filipino conversational and familiar to group members.
- Keep the rule profile and original text intact. The checker returns message keys with numeric data. Review translates them at render time. UTF-16 selection offsets are independent of the displayed character count. The counter uses grapheme clusters where Intl.Segmenter is available and falls back to Unicode code points.
- Verify matching keys and placeholders with the locale unit test. Check both pages, Back and Forward, undo, translated findings, long drafts and narrow layouts in [Playwright](../tests/e2e/language.spec.ts). Test changes to dialog copy with keyboard navigation and large text.
- Vite renders two static HTML heads from [page-head.ts](../src/lib/page-head.ts) for `https://bago-i-post.vercel.app/`. Each route has its own canonical URL, alternate language links, social metadata and WebApplication JSON-LD. The [discovery module](../src/lib/discovery.ts) supplies the sitemap, robots directives, a short public llms.txt summary and a shared English install manifest. Both pages use the 1200 × 630 JPEG. Keep private guides and profile lists out of discovery files.
- Serve the generated directory indexes at their own paths. Check both raw HTML responses and the share image on the deployed host before announcing. React, Radix and i18next ship in separate hashed chunks shared by both pages. Both dictionaries and all draft tools remain available after startup. The QR designer loads on request. A fresh offline launch remains deferred.

## QR rendering and writing aids

The [QR dialog](../src/features/qr/qr-dialog.tsx) loads the designer on demand. Its state is independent of the editor. The [filename hook](../src/hooks/use-file-name.ts) normalizes and shortens the logo name for display only. The [renderer](../src/features/qr/render.ts) encodes UTF-8 bytes with qrcode, reserves a white border, draws the optional local bitmap and labels on a canvas, and sends the pixels to an [inline worker](../src/features/qr/verify.worker.ts) that compares the bytes decoded by jsQR with the input. The [preview hook](../src/features/qr/use-card.ts) debounces changes for 180 ms and rejects stale results. A separate canvas retains the previous verified frame while settings change. A passing image becomes a downloadable object URL. Design changes invalidate the previous download. Cleanup revokes URLs and closes decoded bitmaps. The browser downloads the tool code on demand. PNG generation and export require no API endpoint. Vercel serves the hashed designer script on first use. Download links point to local blob URLs. When enabled, the separate [download action](analytics.md#events) sends a count directly to PostHog without the PNG or its contents.

Post suggestions match literal topic words before English and Filipino hints in content.ts. Only active official tags can appear. Choosing a suggestion uses the same insertion and undo behavior as the full list. Templates use the current locale and append to the existing draft through an explicit action. Review counts line breaks in source order and preserves the checker’s UTF-16 offsets.

## Presence

The [footer control](../src/features/presence/presence.tsx) uses a loopback Worker in Vite development mode `presence`. Production builds omit the connection by default. With [hosted presence](development.md#hosted-presence) configured, only the canonical site can mount the control and its Privacy disclosure. The [hook](../src/hooks/use-presence.ts) connects to the selected Worker and sends a fixed ping every 30 seconds. Input, scroll and pointer presses reset a local two-minute idle timer. Hiding the page or going offline disconnects it. After a failure, the next attempt waits 1–2 seconds, then 2–4, 4–8, 8–16 and 16–32 seconds. Further attempts wait 60–120 seconds. The randomized delay resets after a heartbeat reply. The count disappears while disconnected. The editor never depends on the socket.

The [session helper](../src/lib/presence-session.ts) uses Web Locks and BroadcastChannel to elect one visible, active tab per origin and browser storage partition. Each open page also holds a shared identity lock so a fresh tab can recover the session even after the original tab becomes hidden. Hiding a tab releases its connection leadership while keeping the identity available. Closing the page releases the identity lock. A waiting tab takes over when the active tab hides, goes idle or closes. Without those APIs each tab connects independently. Session storage holds a random session key and the last assigned slot across reloads. If blocked, the current page keeps them in memory. The key and preferred slot travel in the WebSocket subprotocol. Peers receive only numeric roster slots.

The [Worker](../presence/worker.ts) merges overlapping sockets for one session. It holds disconnected names in memory for up to two minutes, subject to capacity and Worker eviction. A reconnect can reclaim its slot whenever free. The [alphabetized list](../src/data/codenames.ts) defines 128 slots. Both languages use the same names and avatar geometry. There is no visitor database, draft transfer or cursor sharing. Counts estimate active browser sessions. The [presence audit](presence-audit.md#connection-limits) records the limits. The Worker defaults to the exact production origin. Local commands override the allowlist. Origin checks restrict browser connections and do not authenticate visitors.

## Recovery and traffic measurement

The editor sends [allowlisted actions](analytics.md) directly to PostHog over HTTP when configured. Each event has a new random ID. The checker stays independent of analytics. Keep action calls in user interaction handlers so renders and automatic rechecks do not inflate counts.

The build emits a static noindex 404 page and injects [recovery styles](../src/styles/error-page.css) into the HTML. Failed startup scripts reveal a localized retry link even when the stylesheet cannot load. React render failures keep the draft and mode above the error boundary. Retry remounts the editor and clears review and undo state. Reloading still loses the draft.

The production origin loads Vercel Web Analytics. [The filter](../src/lib/analytics.ts) accepts only page views on the two language routes, discards query strings and fragments, and rejects custom events. Never pass draft text, clipboard data, rule entries or findings to analytics. The shared head includes Google Search Console verification on both routes.
