# Bago I-post — Brand

## Product identity

| Item | Direction |
| --- | --- |
| Display name | **Bago I-post** |
| Project folder and package slug | `bago-i-post` |
| Slogan | **Check first. Post with confidence.** |
| Homepage heading | **Check a Facebook group post or comment.** |
| Page title | **Bago I-post — Facebook Post and Comment Checker** |
| Short description | Check Facebook group posts and comments for flagged words and links. Find official hashtags and preview your draft. |
| Profile label | Identify the group in Review and the rules dialog. Keep the header independent of the profile. |
| Companion notice | This companion tool checks drafts against the active group's published guidelines. Group admins make the final moderation decisions. |

The slogan invites a quick review before sharing without promising admin approval. Keep the rules reminder group-neutral in Review and View rules. The rules dialog title and post previews identify the group. Keep the app name usable when the group is renamed or another profile is added.

## Voice

Use concise, conversational English for rules and actions. The brand can use light Taglish. Call out what the member can fix, point to the relevant guide, and keep uncertain policy wording direct.

| Situation | Suggested copy |
| --- | --- |
| Start | Paste to check now, or type and choose Check draft. |
| Actions | Check draft · Copy draft |
| Missing tag | Add an official hashtag that fits your post. |
| Cap | This post has 4 hashtags. The limit is 3. |
| Keyword | Select a term to find and rephrase it in your draft. |
| Link | Links are not allowed. Use this for the app’s prohibited link setting. |
| Clean | No issues found in the published checks. |
| Stale | Check again after changing your draft or mode. |
| Copied | Copied on the button, Draft copied. in the live announcement |
| Copy unavailable | Copy manually |

## Typography

Instrument Sans is the primary family for the logo, headings, editor, and interface. Use IBM Plex Mono for short literal matches and technical values such as a rules profile revision. The [design system](design-system.md#typography) specifies weights, sizes, and fallbacks.

## Message Check · Porcelain

[Open the visual brand sheet](brand-sheet.png) · [Full-size artwork](brand/porcelain.webp)

A white porcelain speech bubble sits on a satin black tile. One continuous black check cuts through its upper-right edge. The opening is part of the silhouette. Keep the check the same color as the tile. Review communicates the actual check result.

### Interface and artwork

Use neutral light and dark surfaces around the porcelain tile. Choose dark lettering for light backgrounds and near-white lettering for dark backgrounds. The social preview uses the dark palette. Keep focus, selection and tabs neutral. Reserve green for clean checks, amber for review and red for failures. Pair each status with text.

### Logo and wordmark

Use the black tile in both themes. Pair it with **Bago I-post** in Instrument Sans Bold (700) with −0.025 em tracking. In the header, use a 40 px tile, a 12 px gap and a 24 px wordmark on desktop. Below 359 px the tile is 28 px. On narrow screens use an 8 px gap and a 20 px wordmark. Below 360 px use a 16 px wordmark, with a 4 px gap below 359 px. Keep the name on one line. Leave at least a quarter of the tile width clear around the combination. Use the standalone symbol in tight spaces. Preserve the aspect ratio, bubble tail, white glaze and open corner.

| Artwork | Use |
| --- | --- |
| [Light surface](brand/lockup-light.png) · [Dark surface](brand/lockup-dark.png) | Transparent PNGs with ink or light lettering for slides and artwork |
| [Header logo](../public/brand/logo.webp) | 160 × 160 WebP beside live text. Give the image empty alt text when the name is already visible. |
| [Light favicon](../public/favicon.svg) · [Dark favicon](../public/favicon-dark.svg) · [ICO](../public/favicon.ico) | The flat SVG inverts for dark mode. The ICO contains 16, 32 and 48 px frames. |
| [Apple touch](../public/apple-touch-icon.png) | 180 × 180 opaque PNG with square edges for system rounding |
| [192 px](../public/icons/icon-192.png) · [512 px](../public/icons/icon-512.png) | Rounded PNG launcher tiles with transparent corners |
| [Maskable](../public/icons/icon-maskable-512.png) | 512 × 512 full-bleed PNG with the symbol inset for circular and shaped masks |
| [Social preview](../public/brand/og-image.jpg) | 1200 × 630 JPEG with the slogan, review checklist and Check draft action |

The [generated web manifest definition](../src/data/content.ts) declares the launcher icons. Keep the square maskable version separate from the rounded artwork. Use the [design system](design-system.md) for interface colors and the [theme tokens](../src/styles/tokens.css) for implementation.

### Flat mark and theme switching

The [MessageCheck component](../src/components/brand/message-check.tsx) provides the flat version for About and the SVG favicons. It accepts SVG props, including a ref. Use `<MessageCheck inverted />` on a dark surface. It is decorative by default. For standalone use, supply an accessible name and role.

The tile, bubble and check expose `data-part` attributes. The check has a normalized path length of 1 for future stroke animations. Keep the default mark still and respect reduced motion. When changing geometry, render the light and inverted component at 64 × 64 with React’s renderToStaticMarkup and update both SVGs and the raster fallbacks. The [brand test](../tests/unit/brand.test.ts) compares the SVGs with the component.

The document head switches the SVG favicon for Light, Dark and System. The ICO fallback uses the black tile. Installed icons use the same porcelain artwork in both modes. Keep the full-resolution master and presentation artwork in docs. Only the optimized exports belong in public.

## Discovery copy

Natural phrases for page and sharing copy include Facebook group post checker, Facebook comment checker, Facebook group rules checker, official hashtags, Facebook post preview, Taglish draft checker. Mention EPH only where the profile is relevant. Both language pages use their own canonical URL and share the absolute JPEG URL at https://bago-i-post.vercel.app/brand/og-image.jpg. Keep the product name and slogan unchanged across languages.
