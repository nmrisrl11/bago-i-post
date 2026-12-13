# Bago I-post — Architecture

## Stack

React and TypeScript provide the editor and results interface. Vite produces a static build. Use npm, Tailwind CSS v4 through its Vite plugin, and shadcn/ui Radix Nova primitives. The header pairs the porcelain Message Check WebP with live text. The shared theme defines review accents. Zod validates the built-in profile, Lucide supplies interface icons, and Fontsource serves the brand fonts locally. Vitest tests the checker and Playwright tests the browser flow. GitHub and Vercel are the proposed source and hosting workflow. Figma is the design workspace when visual mockups are needed.

## Source layout

```text
src/
  i18n.ts            react-i18next setup, path detection and history navigation
  data/locales/      English and Filipino translation resources
  data/content.ts    Shared product identity, metadata, copy, guide links and manifest definition
  app.tsx       Shell, active profile, editor mode, and composition
  components/brand/  Flat MessageCheck SVG with targetable tile, bubble and check
  components/layout/  AppHeader with View rules, QR code, language and theme, AppFooter with About, How it works and Privacy
  components/ui/  Reusable shadcn primitives
  features/editor/  DraftEditor, DraftTools, DraftPreview, HashtagPicker, ReviewPanel and RulesGuide
  features/qr/  Standalone QR designer, image rendering and local verification
  hooks/        Reusable browser interactions including useCopyToClipboard
  lib/rules/    Profile types, validation, matching, and the built-in EPH profile
  styles/
    index.css   Tailwind entry point, global defaults, and editor component styles
    tokens.css  Brand tokens and Tailwind theme mappings
    browser.css  Page canvas and selection styles
    scrollbars.css  Page and draft scrollbar styles
    fonts.css   Self-hosted font faces and loading behavior
tests/
  unit/         Profile and matcher behavior
  e2e/          Member workflow and recovery
```

The clipboard hook exposes copy(text), state and reset(). Call copy only from a user action. Reset when editing or switching modes so a late permission decision cannot replace current feedback. CopyDraftButton handles the read-only manual copy dialog. The hook never reads the clipboard.

DraftPreview uses the checker’s hashtag ranges to style the original text without parsing HTML. DraftTools reads the cleaned text and change summary from planNormalization only while the Normalize dialog is mounted.

Extract feature components as the interface grows. Keep the rule engine and profile validator independent of React.

Use [src/data/content.ts](../src/data/content.ts) as the single entry point for static app content. Vite fills the head placeholders in index.html and serves or emits site.webmanifest from the same values. Keep rule data in the validated profile. Official guidance links are keyed by profile ID and open only on user navigation, without a referrer or draft data.

## Data flow

1. The user enters draft text and selects a mode.
2. The interface passes the current draft, mode, and profile to `checkDraft(text, mode, profile)`.
3. The checker returns findings with IDs, messages, optional source IDs, and optional text ranges. The picker uses `draftTags(text)` to count tags and reserve official slots.
4. Typing or changing mode invalidates the result and drops the undo snapshot. Paste and explicit edits recheck nonempty text.
5. Explicit actions select or replace an occurrence, insert a tag, remove a link, apply previewed normalization, clear, undo or copy. One previous draft is held in memory for undo. Keep those effects in the UI layer.

Use React component state for the draft, mode, and review. This single screen has one owner for that state. Consider Zustand if future routes or independent views need to share it. The rules module validates the bundled profile once at startup. Keep data and result formats independent of React.

## Privacy and deployment

Drafts stay local and in memory in the first release. A reload clears them. The public host serves the site, fonts, and approved bundled assets. A review of the production build should confirm that draft text stays out of requests and that only intended rules ship. Keep authentication and a hosted database for a later, owner-approved admin workflow.

The theme preference is stored locally under `bago-i-post-theme`. The document head restores an explicit preference before the stylesheet paints. CSS follows the system preference when System is selected or storage is unavailable. The head selects the corresponding flat SVG favicon before the editor loads and watches the root theme and device preference for changes. The manifest declares the install icons separately. The stylesheet link uses Vite's `?direct` request in development so the response is served as CSS. The production build rewrites it to a hashed CSS asset.

## Language and discovery

English uses `/` and Filipino uses `/fil/`. The [i18next setup](../src/i18n.ts) reads the path with i18next-browser-languagedetector and falls back to English. Resources ship with the app. The language control changes the URL through browser history and calls i18next without reloading React. Back and Forward detect the language again. The URL contains no draft data. Only the theme is persisted in local storage.

- Use [content.ts](../src/data/content.ts) for the product name, shared slogan, language names, paths and URLs. Add each interface message to [en.json](../src/data/locales/en.json) and [fil.json](../src/data/locales/fil.json). Use `useTranslation()` in components and let React escape text. Use i18next interpolation, context and plural forms for sentences that depend on values. Include accessible names and errors. Keep Filipino conversational and familiar to group members.
- Keep the rule profile and original text intact. The checker returns message keys with numeric data. Review translates them at render time. UTF-16 selection offsets are independent of the displayed character count. The counter uses grapheme clusters where Intl.Segmenter is available and falls back to Unicode code points.
- Verify matching keys and placeholders with the locale unit test. Check both pages, Back and Forward, undo, translated findings, long drafts and narrow layouts in [Playwright](../tests/e2e/language.spec.ts). Test changes to dialog copy with keyboard navigation and large text.
- Vite renders two static HTML heads from [page-head.ts](../src/lib/page-head.ts) for `https://bago-i-post.vercel.app/`. Each route has its own canonical URL, alternate language links, social metadata and WebApplication JSON-LD. The [discovery module](../src/lib/discovery.ts) supplies the sitemap, robots directives, a short public llms.txt summary and a shared English install manifest. Both pages use the 1200 × 630 JPEG. Keep private guides and profile lists out of discovery files.
- Serve the generated directory indexes at their own paths. Check both raw HTML responses and the share image on the deployed host before announcing. Offline behavior, caching and bundle work belong to the final optimization pass.

## QR rendering and writing aids

The [QR dialog](../src/features/qr/qr-dialog.tsx) loads the designer on demand. Its state is independent of the editor. The [filename hook](../src/hooks/use-file-name.ts) normalizes and shortens the logo name for display only. The [renderer](../src/features/qr/render.ts) encodes UTF-8 bytes with qrcode, reserves a white border, draws the optional local bitmap and labels on a canvas, and sends the pixels to an [inline worker](../src/features/qr/verify.worker.ts) that compares the bytes decoded by jsQR with the input. The [preview hook](../src/features/qr/use-card.ts) debounces changes for 180 ms and rejects stale results. A separate canvas retains the previous verified frame while settings change. A passing image becomes a downloadable object URL. Design changes invalidate the previous download. Cleanup revokes URLs and closes decoded bitmaps. The browser downloads the tool code on demand. PNG generation and export require no API endpoint.

Post suggestions match literal topic words before English and Filipino hints in content.ts. Only active official tags can appear. Choosing a suggestion uses the same insertion and undo behavior as the full list. Templates use the current locale and append to the existing draft through an explicit action. Review counts line breaks in source order and preserves the checker’s UTF-16 offsets.
