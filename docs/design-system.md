# Bago I-post — Design system

## Visual foundations

| Role | Light | Dark |
| --- | --- | --- |
| Page | #FAFAFA | #0A0A0A |
| Panels | #FFFFFF | #141414 |
| Draft and search fields | #FFFFFF | #171717 |
| Main text and primary button fill | #171717 | #FAFAFA |
| Primary button text | #FFFFFF | #171717 |
| Secondary text | #525252 | #A3A3A3 |
| Panel borders | #E5E5E5 | #292929 |
| Input borders | #D2D2D2 | #424242 |
| Focus ring | #525252 | #D4D4D4 |
| Active tab | #FFFFFF | #404040 |
| Selected text background | #D4D4D4 | #525252 |
| Dialog backdrop | Black at 26% | Black at 54% |
| Clean result text | #166534 | #86EFAC |
| Review text | #65400C | #FFDB9C |
| Error text | #A8271C | #FFAAA0 |

Use a solid inset outline for keyboard focus on scrollable tab panels. Let QR controls wrap and stack according to the dialog width at large text sizes. Use a 2 px focus outline with a 1 px offset on text fields. Increase input border contrast when the device requests it. Use neutral surfaces to keep the draft prominent. Use neutral contrast for focus, selection and active tabs. Use a theme-aware tint without blur on all modal backdrops. Pair green clean results and amber review findings with icons and explanations. Explain copy failures in the manual copy dialog.

Use CSS custom properties and Tailwind v4 theme tokens for shared styling, shadcn/ui with Radix for primitives, and semantic theme tokens for review accents. Verify contrast for actual text and control states before committing color combinations.

The editor defaults to System and follows changes to the device appearance. The header's **Theme** control also offers Light and Dark. Both palettes have semantic colors for scrollbars, selected text, review messages, and focus.

On fine-pointer devices, the page and draft editor use rounded scrollbar thumbs on transparent tracks where supported. Hover and drag use stronger theme colors. The page reserves its scrollbar gutter to keep the layout steady as results appear. Touch and forced-colors modes use native scrollbars. Forced-colors mode also uses native text selection colors.

## Typography

| Role | Family | Weight | Size and use |
| --- | --- | --- | --- |
| Logo wordmark | Instrument Sans | 700 | Size for the lockup and check the spacing at header scale |
| Display and hero | Instrument Sans | 700 | 30–36 px, responsive |
| Section headings | Instrument Sans | 600 | 20–24 px |
| Body and draft editor | Instrument Sans | 400 | 16 px with a line height around 1.5 |
| Buttons, tabs, and labels | Instrument Sans | 600 | 14–16 px, sentence case |
| Exact text matches and technical values | IBM Plex Mono | 400 | 13–14 px for short snippets and profile revisions |

Use Instrument Sans with tabular numerals for the hashtag counter. Keep editable drafts and full finding explanations in Instrument Sans. Use system fallbacks while fonts load.

For the web build, self-host the Instrument Sans variable WOFF2 in normal style and the IBM Plex Mono regular WOFF2. Include their license notices. Preload the Latin Instrument Sans face used by the initial screen. Use `font-display: optional` so slow font loads leave text in the system fallback for that page view. Check the wordmark, editor, and status labels on mobile and at browser zoom.

## Icons

Use the [porcelain tile](brand.md) in the header and the flat MessageCheck in About. Keep the check continuous through the corner. The brand symbol is independent of the validation state.

Use Lucide for standard interface actions and statuses. Import the canonical suffixed component from lucide-react and use the same name in JSX. For example:

~~~tsx
import { ClipboardIcon, UploadIcon } from "lucide-react";
~~~

Use these exports directly in both app and generated shadcn code. Use the LucideIcon type when a component accepts a Lucide icon as a prop.

Set aria-hidden on decorative icons beside a visible label such as **Copy draft**. Give an icon-only button an accessible name that describes its action. Render status symbols beside the written finding. Use the app's own artwork for the wordmark and install icons.

## Layout and interaction

Keep the editor and dialogs within the viewport safe area. In portrait on iOS Home Screen launches, reserve another 1.75rem above the header and dialogs because the status bar blur extends below the reported inset. Browser tabs and landscape layouts use the device insets alone.

Align the header and footer to the desktop editor width. Order header controls as View rules, QR code, Language and Theme opposite the brand. Use compact icons with accessible labels on narrow screens. Show both language names in their own language and keep the current selection visible in the menu. Use a 28 px logo below 359 px. Use a 28 px workspace radius and a 16 px inner panel radius with 12 px padding on narrow screens. Increase the panel radius to 24 px on larger screens. Frame the main workspace with a rounded inset and subtle dot pattern. Keep the draft and review on a single surface with a divider. Group About, How it works and Privacy in the footer. Center them above the slogan on phones. Link to the GitHub repository from About and disclose production page counts in Privacy.

- Put the rules label, mode, draft field, check, and copy in a predictable order. Use a single-column layout on narrow screens. Align the results beside the textarea only when both columns remain comfortable.
- Keep Preview, Normalize, Clear and one-step Undo beside the textarea. Review and View rules share the reminder “Check the latest rules and guidelines before sharing.” Group findings by category and show shared guidance once. Keep every match selectable. Pair each link with its own Remove action and keep the full address accessible when truncated.
- Let the draft field grow with its content using `field-sizing-content` and `resize-none`. Cap its height relative to the viewport and allow native vertical scrolling. Wrap long strings and keep the counter outside the scrolling region. Bound keyword and link lists separately so large reviews leave the category headings and counts available. Give the textarea a visible label and preserve native keyboard selection and undo. Use text and a short snippet in each finding. A jump control focuses the textarea and selects the precise occurrence.
- Use shadcn Scroll Area for hashtag choices and rules. Keep search above the scrolling content. Use the same rounded hashtag shape for picker buttons and read-only badges. Separate post keywords and hashtags into searchable tabs. Sort both lists A–Z, ignoring case and punctuation. Use spacing to separate keywords and the rules reminder. Keep the hashtag picker searchable and operable with keyboard and touch. Display count and cap together in Post mode and use the current profile's label.
- Provide visible focus, readable text at zoom, and sufficient touch target spacing. Color pairs with words or icons for status. Announce a completed check or copy through a polite live region. Announce a stale review once when the draft or mode changes. Let tabs and action rows wrap at enlarged text sizes. Stack the editor and review when their container cannot fit both. Selected rule counts inherit the tab foreground. Use motion-safe animations for dialog content and overlays.
- Use a brief, restrained transition for state changes and honor reduced-motion preferences. Keep action labels visible where an icon would be ambiguous.

## Menus and related controls

Theme options use a filled background on hover and focus, with a checkmark for the selected theme. Keep the option highlight free of borders and rings.

- Keep frequent actions visible. Use tabs for peer views, a select for one persistent choice, a menu for related commands, and a dialog for longer content. Use a link for navigation.
- Label triggers clearly. Keep their width stable when a selection changes. Show the selected option with a check mark and provide a distinct focus highlight.
- Open beside the trigger with a small gap, align to its nearest edge, and keep the popup inside the viewport. Use generous touch targets and brief motion that respects reduced motion.
- Support keyboard opening, arrow navigation and Escape. Restore focus to the trigger after dismissal. Allow outside dismissal without changing the selection.
- Keep the official guidance link underlined in Review and View rules. Announce that it opens a new tab so the draft stays available.

## Draft dialogs

Give the Templates and character count row 8 px of vertical padding inside the editor.

Keep the QR dialog header fixed and put settings in Content, Style and Logo tabs. Keep the preview beside the settings on desktop and above them on phones. Pair Reset style with the Appearance heading and disable it at defaults. Keep the upload focus ring inside the field. Show the centered logo thumbnail, compact filename, replacement and removal actions together. Place the 512 px and 768 px options beside Download PNG. Keep the latest verified image visible while checking edits and disable stale downloads.

Use compact template rows with an icon, title and outline. Inserting a template preserves the paragraph breaks shown as separators in the picker. Place Templates beside the character count in Post mode. Show up to three suggested tags outside the alphabetical list when the search field is empty. Show line numbers on multiline findings. Place the character count in its own row inside the field border. Keep it below the native textarea and associate it with the field as a description. Avoid live announcements on every keystroke.

Keep Check draft as the filled primary action. Copy draft uses a quieter ghost button with stable dimensions and shows Copied briefly on success. Announce the result separately from review feedback. If automatic copying fails, focus and select the complete read-only draft in Copy manually. Show keyboard or touch instructions, a Select all button and a way back to the trigger. Closing the dialog does not imply clipboard success.

Preview uses a group byline for posts and a rounded reply bubble for comments. Preserve the original whitespace and wrap long words. Use the preview tag token for noninteractive hashtags. Keep draft URLs as plain text. Leave out publishing and reaction controls.

Normalize lists the proposed changes and opens on Cleaned up. Use the Original and Cleaned up tabs to compare text in a stable scroll area. Offer Cancel and Apply changes only when the text changes. Otherwise explain what was checked and offer Back to draft. Keep the dialog scrollable on short screens.

## States to design

Sketch the empty editor, checked draft, findings, stale result, and clipboard failure. Check the mobile layout with the keyboard open and the editor populated with several paragraphs. Use synthetic text in Figma and shared screenshots.

## Presence

Place the optional online count beside the footer slogan. Show the current visitor first with a text label and a geometric avatar. Reserve the count’s space while connecting and keep its width stable through three digits. Show up to five standard rows. Focus the keyboard-scrollable list on open, including short lists that may overflow at larger text sizes. Wrap names and put the self label below the name when space is tight. Use the same codename and avatar in both languages.

## Missing pages and interrupted drafts

Use the same centered, card-free layout for an old link, a page that cannot open and an interrupted draft. Keep the brand above one plain-language heading, a short explanation and one action. Keep status codes out of the visible copy. When a draft is available, lead with that reassurance and show the exact text for manual copying. Keep the recovery styles inline so both languages remain readable without the main stylesheet.
