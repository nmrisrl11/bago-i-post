# Bago I-post — Rules data contract

Maintainers update [eph.json](../src/lib/rules/eph.json) and rebuild the app. The [Vite configuration](../vite.config.ts) loads the [validated v1 profile](../src/lib/rules/eph.ts) before development or build. Invalid data stops the build. Only the parsed and sorted result reaches the browser.

| Profile field | v1 meaning |
| --- | --- |
| `schemaVersion` | File format version. Start at `1`. |
| `id`, `name` | Stable profile key and editable display name. |
| `revision`, `verifiedOn` | Content revision and ISO calendar date for source verification. |
| `sources` | Source records with ID, title, and optional HTTPS reference. |
| `keywords` | Stable ID, text, matching mode (`whole-term` or `literal-fragment`), scope, source ID, optional whole-term `variants` (up to 32 literal strings of 1–200 characters) and optional single-line `replacement` (1–200 characters). |
| `hashtags` | Official tag list, minimum official tags, total cap, and source ID. Applies to posts. |
| `links` | Set each mode to `prohibited` for a no-links warning, `review` to flag URL-like text or `off` to skip the link check. |

Validate the structure and supported version, scopes, unique IDs, source references, nonempty terms, case-insensitive duplicate hashtags, and coherent hashtag limits. Validate changes before release. Keep synthetic fixture values in the repository.

## Checker result

A finding contains an `id`, a `kind` (keyword, link or hashtag) and a language-independent `message` key. The hashtag-limit finding also includes the observed `count`. Review resolves the key with react-i18next and interpolates the active profile limits. Switching languages preserves the findings and their ranges. Text findings include `text` and a `range`. Findings tied to a profile source include its `sourceId`. Variants must be unique ignoring case and must not duplicate a whole-term entry. A variant match includes `variantOf` with the listed term and retains the exact draft spelling in `text`. It does not inherit the base replacement. A finding may carry a `replacement` for its range. An empty replacement removes a link. The editor uses the same hashtag tokenizer as the checker for the live count.

Use half-open UTF-16 offsets to match textarea selection. Sort text findings by source position and use a stable order for findings without ranges. The editor invalidates the previous findings when the draft or mode changes. The app never stores a draft inside a rules profile.

## Example profile

This synthetic example illustrates the maintainer format.

~~~json
{
  "schemaVersion": 1,
  "id": "demo-group",
  "name": "Demo group",
  "revision": "1",
  "verifiedOn": "2026-12-13",
  "sources": [{ "id": "demo", "title": "Example guidance" }],
  "keywords": [
    { "id": "demo-promo", "text": "promo", "replacement": "offer", "match": "whole-term", "scope": "both", "sourceId": "demo" }
  ],
  "hashtags": {
    "official": ["#ask", "#tip", "#share"],
    "minimumOfficial": 1,
    "totalLimit": 3,
    "sourceId": "demo"
  },
  "links": { "post": "review", "comment": "review" }
}
~~~
