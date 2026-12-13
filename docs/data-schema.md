# Bago I-post — Rules data contract

Use **Load rules** to import a v1 JSON profile. The file can be up to 250 KB. The imported profile stays in memory for the current tab.

| Profile field | v1 meaning |
| --- | --- |
| `schemaVersion` | File format version. Start at `1`. |
| `id`, `name` | Stable profile key and editable display name. |
| `revision`, `verifiedOn` | Content revision and ISO calendar date for source verification. |
| `sources` | Source records with ID, title, and optional HTTPS reference. |
| `keywords` | Stable ID, text, matching mode (`whole-term` or `literal-fragment`), scope, and source ID. |
| `hashtags` | Official tag list, minimum official tags, total cap, and source ID. Applies to posts. |
| `links` | Set each mode to `review` to flag URL-like text or `off` to skip the link check. |

Validate the structure and supported version, scopes, unique IDs, source references, nonempty terms, case-insensitive duplicate hashtags, and coherent hashtag limits. A bad import should explain the offending field and preserve the active profile. Keep synthetic fixture values in the repository.

## Checker result

A finding contains an `id` and a user-facing `message`. Text findings include `text` and a `range`. Findings tied to a profile source include its `sourceId`. The editor uses the same hashtag tokenizer as the checker for the live count.

Use half-open UTF-16 offsets to match textarea selection. Sort text findings by source position and use a stable order for findings without ranges. The editor invalidates the previous findings when the draft, mode, or active profile changes. The app never stores a draft inside a rules profile.

## Example profile

Copy this synthetic example into a JSON file to try local import.

~~~json
{
  "schemaVersion": 1,
  "id": "demo-group",
  "name": "Demo group",
  "revision": "1",
  "verifiedOn": "2026-12-13",
  "sources": [{ "id": "demo", "title": "Example guidance" }],
  "keywords": [
    { "id": "demo-promo", "text": "promo", "match": "whole-term", "scope": "both", "sourceId": "demo" }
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
