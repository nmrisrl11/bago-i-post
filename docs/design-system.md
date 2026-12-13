# Bago I-post — Design system

## Visual foundations

| Token | Value or role |
| --- | --- |
| Page background | Warm cream `#F7F6F2` |
| Editor and panels | White `#FFFFFF` |
| Main ink | Dark charcoal `#182421` |
| Brand and primary action | Deep teal `#0F665A` |
| Review and findings | Amber accents paired with readable text and a status label |
| Primary type | Instrument Sans with a system sans-serif fallback |
| Monospace type | IBM Plex Mono with a system monospace fallback |

Use CSS custom properties and Tailwind v4 theme tokens for shared styling, shadcn/ui with Radix for primitives, and the main stylesheet's components layer for review accents. Verify contrast for actual text and control states before committing color combinations.

The editor defaults to System and follows changes to the device appearance. The header's **Theme** control also offers Light and Dark. Both palettes have semantic colors for scrollbars, selected text, review messages, and focus.

On fine-pointer devices, the page and draft editor use rounded scrollbar thumbs on transparent tracks where supported. Hover and drag use stronger theme colors. The page reserves its scrollbar gutter to keep the layout steady as results appear. Touch and forced-colors modes use native scrollbars. Forced-colors mode also uses native text selection colors.

## Typography

| Role | Family | Weight | Size and use |
| --- | --- | --- | --- |
| Logo wordmark | Instrument Sans | 700 | Size for the lockup and check the spacing at header scale |
| Display and hero | Instrument Sans | 700 | 32–48 px, responsive |
| Section headings | Instrument Sans | 600 | 20–24 px |
| Body and draft editor | Instrument Sans | 400 | 16 px with a line height around 1.5 |
| Buttons, tabs, and labels | Instrument Sans | 600 | 14–16 px, sentence case |
| Exact text matches and technical values | IBM Plex Mono | 400 | 13–14 px for short snippets and profile revisions |

Use Instrument Sans with tabular numerals for the hashtag counter. Keep editable drafts and full finding explanations in Instrument Sans. Use system fallbacks while fonts load.

For the web build, self-host the Instrument Sans variable WOFF2 in normal style and the IBM Plex Mono regular WOFF2. Include their license notices. Preload the Latin Instrument Sans face used by the initial screen. Use `font-display: optional` so slow font loads leave text in the system fallback for that page view. Check the wordmark, editor, and status labels on mobile and at browser zoom.

## Icons

Use Lucide for standard interface actions and statuses. Import the canonical suffixed component from lucide-react and use the same name in JSX. For example:

~~~tsx
import { ClipboardIcon, UploadIcon } from "lucide-react";
~~~

Use these exports directly in both app and generated shadcn code. Use the LucideIcon type when a component accepts a Lucide icon as a prop.

Set aria-hidden on decorative icons beside a visible label such as **Copy draft**. Give an icon-only button an accessible name that describes its action. Render status symbols beside the written finding. Use the app's own artwork for the wordmark and install icons.

## Layout and interaction

- Put the rules label, mode, draft field, check, and copy in a predictable order. Use a single-column layout on narrow screens. Align the results beside the textarea only when both columns remain comfortable.
- Give the textarea a visible label and preserve native keyboard selection and undo. Use text and a short snippet in each finding. A jump control focuses the textarea and selects the precise occurrence.
- Keep the hashtag picker searchable and operable with keyboard and touch. Display count and cap together in Post mode and use the current profile's label.
- Provide visible focus, readable text at zoom, and sufficient touch target spacing. Color pairs with words or icons for status. Announce a completed check or copy through a polite live region, and avoid announcements on every keystroke.
- Use a brief, restrained transition for state changes and honor reduced-motion preferences. Keep action labels visible where an icon would be ambiguous.

## States to design

Sketch the empty editor, checked draft, findings, stale result, missing profile, import failure, and clipboard failure. Check the mobile layout with the keyboard open and the editor populated with several paragraphs. Use synthetic text in Figma and shared screenshots.
