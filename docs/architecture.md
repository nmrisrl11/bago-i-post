# Bago I-post — Architecture

## Stack

React and TypeScript provide the editor and results interface. Vite produces a static build. Use npm, Tailwind CSS v4 through its Vite plugin, and shadcn/ui Radix Nova primitives. The header pairs the Hashtag Check WebP with live text. The main stylesheet holds review accents. Zod validates imported profiles, Lucide supplies interface icons, and Fontsource serves the brand fonts locally. Vitest tests the checker and Playwright tests the browser flow. GitHub and Vercel are the proposed source and hosting workflow. Figma is the design workspace when visual mockups are needed.

## Source layout

```text
src/
  app.tsx       Shell, active profile, editor mode, and composition
  components/layout/  AppHeader with profile import and theme, AppFooter with help and privacy
  components/ui/  Reusable shadcn primitives
  features/editor/  DraftEditor, HashtagPicker, and ReviewPanel
  rules/        Profile types, import validation, matching, and synthetic sample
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

Extract feature components as the interface grows. Keep the rule engine and profile validator independent of React.

## Data flow

1. The user enters draft text and selects a mode and profile.
2. The interface passes the current draft, mode, and profile to `checkDraft(text, mode, profile)`.
3. The checker returns findings with IDs, messages, optional source IDs, and optional text ranges. The editor uses `hashtagCount(text)` for the live post count.
4. Editing text, changing mode, or changing the profile invalidates the result.
5. Explicit actions select an occurrence, insert a chosen hashtag, or copy the current draft. Keep those effects in the UI layer.

Use React component state for the draft, active profile, mode, and review. This single screen has one owner for that state. Consider Zustand if future routes or independent views need to share it. Keep JSON validation at the import boundary and show validation errors without replacing the last valid profile. Treat imported content as data, with source links displayed only when they pass URL validation. Keep data and result formats independent of React.

## Privacy and deployment

Drafts and imported files stay local and in memory in the first release. A reload clears them. The public host serves the site, fonts, and approved bundled assets. A review of the production build should confirm that draft text and imported profile contents stay out of requests and that only intended rules ship. Keep authentication and a hosted database for a later, owner-approved admin workflow.

The theme preference is stored locally under `bago-i-post-theme`. The document head restores an explicit preference before the stylesheet paints. CSS follows the system preference when System is selected or storage is unavailable. The stylesheet link uses Vite's `?direct` request in development so the response is served as CSS. The production build rewrites it to a hashed CSS asset.
