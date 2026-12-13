# Bago I-post — Brand

## Product identity

| Item | Direction |
| --- | --- |
| Display name | **Bago I-post** |
| Project folder and package slug | `bago-i-post` |
| Slogan | **Malinaw. Madaling hanapin.** |
| Homepage heading | **Check a Facebook group post or comment.** |
| Page title | **Bago I-post — Facebook Post and Comment Checker** |
| Short description | Check Facebook group posts and comments for flagged words and links. Choose official hashtags, tidy spacing and preview your draft before sharing. |
| Profile label | Identify the group in Review and the rules dialog. Keep the header independent of the profile. |
| Companion notice | This companion tool checks drafts against the active group's published guidelines. Group admins make the final moderation decisions. |

The Filipino slogan emphasizes clarity and making useful discussions easy to find. The group name belongs in Review, the rules dialog and post previews. Keep the app name usable when the group is renamed or another profile is added.

## Voice

Use concise, conversational English for rules and actions. The brand can use light Taglish. Call out what the member can fix, point to the relevant guide, and keep uncertain policy wording direct.

| Situation | Suggested copy |
| --- | --- |
| Start | Paste to check now, or type and choose Check draft. |
| Actions | Check draft · Copy draft |
| Missing tag | Add an official hashtag that fits your post. |
| Cap | This post has four hashtags. The limit is three. |
| Keyword | Select a term to find and rephrase it in your draft. |
| Link | Links are not allowed. |
| Clean | No issues found in the published checks. |
| Stale | Draft changed. Check it again. |
| Copied | Draft copied. |

## Typography

Instrument Sans is the primary family for the logo, headings, editor, and interface. Use IBM Plex Mono for short literal matches and technical values such as a rules profile revision. The [design system](design-system.md#typography) specifies weights, sizes, and fallbacks.

## Hashtag Check

[Open the visual brand sheet](brand-sheet.png) · [Full-size artwork](brand/hashtag-check.webp)

Woven teal bands form the hashtag. The bright green check completes its lower-right corner. Together they represent reviewing a post against group rules. The check belongs to the brand, and the review panel communicates the actual result.

### Interface and artwork

Use neutral light and dark surfaces around the cream Hashtag Check tile. Choose dark lettering for light backgrounds and near-white lettering for dark backgrounds. The social preview uses the dark palette. Keep focus, selection and tabs neutral. Reserve green for clean checks, amber for review and red for failures. Pair each status with text.

### Logo and wordmark

Use the cream tile in both themes. Pair it with **Bago I-post** in Instrument Sans Bold (700) with −0.025 em tracking. In the header, use a 40 px tile, a 12 px gap and a 24 px wordmark on desktop. On narrow screens use an 8 px gap and a 20 px wordmark (18 px below 360 px). Keep the name on one line. Leave at least a quarter of the tile width clear around the combination. Use the standalone symbol in tight spaces. Preserve the aspect ratio, weave, cream field and attached green check.

| Artwork | Use |
| --- | --- |
| [Light surface](brand/lockup-light.png) · [Dark surface](brand/lockup-dark.png) | Transparent PNGs with ink or light lettering for slides and artwork |
| [Header logo](../public/brand/logo.webp) | 160 × 160 WebP beside live text. Give the image empty alt text when the name is already visible. |
| [Vector favicon](../public/favicon.svg) · [ICO](../public/favicon.ico) | Simplified strokes for tabs. The ICO contains 16, 32 and 48 px frames. |
| [16 px](../public/icons/favicon-16x16.png) · [32 px](../public/icons/favicon-32x32.png) | PNG tab fallbacks |
| [Apple touch](../public/apple-touch-icon.png) | 180 × 180 opaque PNG with square edges for system rounding |
| [192 px](../public/icons/icon-192.png) · [512 px](../public/icons/icon-512.png) | Rounded PNG launcher tiles with transparent corners |
| [Maskable](../public/icons/icon-maskable-512.png) | 512 × 512 full-bleed PNG with the symbol inset for circular and shaped masks |
| [Social preview](../public/brand/social-preview.jpg) | 1200 × 630 JPEG with the tagline and product purpose |

The [generated web manifest definition](../src/data/content.ts) declares the launcher icons. Keep the square maskable version separate from the rounded artwork. Use the [design system](design-system.md) for interface colors and the [theme tokens](../src/styles/tokens.css) for implementation.

## Discovery copy

Natural phrases for page and sharing copy include Facebook group post checker, Facebook comment checker, Facebook group rules checker, official hashtags, Facebook post preview, Taglish draft checker. Mention EPH only where the profile is relevant. Once the production destination is chosen, set the canonical URL and use an absolute URL for the social preview.
