# Community release review

December 13, 2026 · [6268454](https://github.com/nmrisrl11/bago-i-post/commit/6268454133074f3d603047ac7a90f7740c8789a7) · Feature freeze

The baseline main script matched the live script byte for byte. Chromium 160 ran against local files with synthetic content and a simulated seven-person roster. The [production verification](handoff.md#last-verification) covered the real Worker separately. The follow-up results below are from local checks. The production baseline, profile and Worker settings are unchanged.

## Local build and accessibility review

December 13, 2026 · Follow-up to the production baseline. Verify the new headers on the next authorized deployment.

| Production build | Before | After |
| --- | ---: | ---: |
| Initial JavaScript, minified | 614.04 kB | 538.51 kB |
| Initial JavaScript, gzip | 189.87 kB | 168.94 kB |
| Largest initial script | 614.04 kB | 218.22 kB |
| QR designer, gzip, on demand | 60.91 kB | 61.05 kB |

The initial totals include all module preloads and the localized rules reminder. The local build omits hosted presence. Production sizes depend on the enabled services. Vite validates the fixed local profile before bundling. Moving Zod out of the client accounts for most of the savings. React, Radix and i18next retained identical hashes across editor-only changes. Both languages and the checker stay available without a second fetch. See [production assets and caching](development.md#production-assets-and-caching) for the release inventory.

In local Chromium, 60 synthetic single-character insertions after five warmups measured a median of 5.0 ms before and 3.2 ms after the initial build and header/footer memoization changes. Including a forced layout read, the median went from 5.3 to 3.5 ms and the 95th percentile from 6.7 to 5.1 ms. These timings cover synchronous editing and layout work. They exclude paint and network latency. The header and footer receive stable props during typing. The tag suggestions, counter and draft controls still update with each edit.

Before the latest reminder and theme changes, the local run passed type checking, build, lint, formatting, 23 unit tests and 96 desktop and mobile Chromium tests. With the original input colors restored, 48 axe-core 4.14.1 scans at 320 and 1280 px across both languages found no automated violations. Hidden focus and color contrast still required manual review.

Review against [WCAG 2.2](https://www.w3.org/TR/WCAG22/):

- **Keyboard and focus (2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.11)**. Removed outline suppression from shared controls. Checked tab changes, visible panel focus, Escape, return focus, long-list navigation and draft selection. The new keyboard test checks the computed outline on every QR panel.
- **Resize and reflow (1.4.4, 1.4.10)**. At 320 CSS pixels with 200% root font size, QR controls overflowed and left only 48 px of settings height. The container layout now wraps tabs and actions, with a scrollable panel. Both languages fit. This simulates narrow layouts and larger text. Native browser zoom and device testing remain separate checks.
- **Contrast (1.4.3, 1.4.11)**. Muted text on muted backgrounds measures 6.86:1 light and 6.15:1 dark. The owner prefers soft default input edges. Against editor fills they measure 1.51:1 light and 1.78:1 dark. This falls below 3:1 wherever the edge is needed to identify a field. Increased contrast mode provides 4.54:1 in both themes. Keyboard focus has a separate solid outline.
- **Names and announcements (1.1.1, 4.1.2, 4.1.3)**. The logo has an empty alt beside the live name. Both links have accessible text. Search, QR and recovery fields have IDs and labels. Reviewed check, stale, copy and QR status regions. The stale announcement stays mounted through continued typing. Automated DOM checks cannot confirm spoken output in NVDA or VoiceOver.

## Draft and roster stress checks

On both language routes at 320, 390, 768 and 1440 px, synthetic checks covered ordinary drafts, a 13,192-character draft with emoji, 100 links and repeated and long tags, a long custom tag, changing findings and local previews. Draft length and individual tag length have no explicit cap. The active Post policy limits the number of tags. A separate 1,000-link English run took about 0.54–0.80 seconds from initiating the check through finding the last row. The review list bounds visible height but renders all actions. Profile this case again before adding pagination because keyboard access and exact text selection matter.

See the [roster measurements](presence-audit.md#local-roster-review) for concurrent visitors and zoom. The follow-up source inventory found no confirmed orphan application modules, dependencies, public files or broken local documentation links. Keep translation context and plural keys, alternate profile paths and generated control options. Some are unused by the current profile but remain part of supported behavior.

## Accessibility follow-up

| Priority | What happened | Local fix and verification |
| --- | --- | --- |
| High | At 200% root text size, both languages overflowed at 320 and 640 px. The 1024 px layout also left too little room for the editor. | The [layout](../src/app.tsx) now checks available space before splitting the workspace. Header actions, tabs and draft controls can wrap. Dialogs allow long text to break. This text-size test differs from native zoom. |
| High | The selected dark Rules counter had 4.11 to 1 contrast. | [Counters](../src/features/editor/rules-guide.tsx) inherit the selected tab’s foreground. Check both tabs in each language. |
| Medium | Dialogs still animated under reduced motion. | [Dialog and backdrop](../src/components/ui/dialog.tsx) entrance and exit animations now run only when motion is allowed. |
| Medium | Edits cleared the status without announcing the stale result. | The [reminder](../src/features/editor/review-panel.tsx) has a persistent polite live region. Its text changes once per transition to stale. Actual screen-reader speech remains unverified. |

The original 52 settled axe-core 4.14.1 scans covered both routes, including editor, review, privacy, rules, roster, QR, manual copy, templates, preview and cleanup states. Six scans flagged the same dark count issue. Some hidden-focus and contrast checks still require human judgment. Early contrast readings during fade-in were excluded. These scans do not certify accessibility.

All 52 scans passed on the updated local build with no automated violations. Axe still marked some hidden-focus and contrast cases for manual review. Both languages passed the 200% text checks at 320, 390, 640, 768, 1024 and 1280 px. Before reverting the experimental link matcher, the build, formatting, lint, 20 unit tests, 76 desktop and emulated mobile browser tests and 18 local presence tests passed. The final regression cases use ordinary links for selection and verify the two plain-text exceptions separately.

## Filipino copy review

Keep familiar actions such as **Suriin**, **Silipin**, **Ayusin** and **Kopyahin**. The following edits are in [fil.json](../src/data/locales/fil.json). Get feedback from a Filipino-speaking member.

| Location | Updated wording |
| --- | --- |
| Clipboard privacy | Makokopya lang ang draft kapag pinili mo ang Kopyahin. Kahit burahin mo ang draft, mananatili ang kopya sa clipboard. |
| Manual selection | Piliin ang lahat |
| Stale review | Nagbago ang draft o ang uri nito. Suriin itong muli. |
| Hashtag cap | Hanggang {{max}} hashtag ang puwede sa isang post. |
| Presence privacy | Iisa ang pansamantala mong pangalan sa mga tab ng browser na ito. Ginagamit ang IP address at session code para limitahan ang mga koneksyon. Pangalan at avatar mo lang ang nakikita ng iba. |
| QR loading | Inihahanda ang QR code… |

The hashtag minimum stays in the applicable plural forms. The cap sentence above replaces only the last sentence.

## What passed

- English and Filipino, Post and Comment, at 320×568, 390×410, 640×400, 768×1024 and 1280×800. All 20 combinations handled a 100-link multiline draft with emoji, Filipino text, long and repeated hashtags and 11,956 UTF-16 code units. At default text size the last link selected the exact text, the editor scrolled to it, Preview and Normalize scrolled by keyboard, and Escape restored focus without changing the draft. No draft length limit was found. A short viewport simulates reduced space only.
- Privacy kept keyboard focus inside the dialog. Mock clipboard writes preserved the long text. The fallback selected the entire draft. Native phone copy menus remain untested.
- All 16 exported PNGs across two languages, two widths, 512 and 768 px exports, and plain or centered-logo variants decoded to the original synthetic URL using jsQR. Software decoding uses the same library as the app. The owner confirmed clear scans from a screen and paper.
- The Worker accepts only heartbeat text after the handshake. Two local tests passed for edit privacy and rejection of unsupported messages. Pointer presses only reset the local idle timer. No cursor configuration, deployment or rate-limit adjustment is needed.
- Both live HTML routes referenced the same hashed bundle and social JPEG. HTML and manifest revalidate, icons and social artwork under their asset directories use one-hour caching, and hashed JavaScript is immutable for one year. Apple, launcher and maskable icons returned their expected dimensions. The opaque maskable icon’s light artwork stayed within 178 px of center on a 512 px canvas.
- The production baseline main script measured 619.27 kB minified and 191.47 kB gzipped. Approximate minified contributions by source-map ranges were React DOM 207 kB, Radix 89 kB, Zod 84 kB and i18next 51 kB. The QR designer loads separately. Keep the current build during the freeze. Later, measure the impact of deferring infrequently used dialogs. The open editor works without a socket. A fresh offline launch is not guaranteed.

## Group decisions

The admin and moderator posts are the source of the 52 listed entries and 70 official tags. The 43 additional forms are app warnings. The owner plans to share only within EPH. The site remains publicly accessible. Keep private guides out of the public bundle.

Both modes warn about ordinary links. Bare `example[.]com` and `example . com` remain unflagged. Outside shares remain manual. See the [rules guide](rules.md#pending-confirmation).
