# Bago I-post — Group rules and profile maintenance

## El PatronHUB source review

The owner supplied three private Facebook guide posts. They were reviewed in Brave on December 13, 2026. Titles below identify the sources for the initial EPH profile. Keep the original source references with the member-only profile or local maintainer notes when appropriate.

| Guide | Verified detail | Product treatment |
| --- | --- | --- |
| Keyword announcement | The admin says a trigger can lead to deletion or a request to edit. The posted screenshot includes ordinary words and email-domain strings. | Flag matches against the captured entries. Treat actual moderation and match behavior as unknown. |
| Hashtag Guide | Posts need a relevant official hashtag and allow at most three total. Up to two extra tags may be personalized. The admin asks members to avoid copying their example personal tag. | Check membership and count in Post mode. Offer the reviewed official list for insertion. Relevance remains a member judgment. |
| Posting Guidelines | The admin reinstated pictures and thumbnails for movies, TV series, and apps, and asked members to be especially careful in comments. The recordkeeping request addresses contributors. | Include thumbnail guidance only where useful. Give no general Excel requirement. |

### Pending confirmation

Clickable links in comments, outside Facebook shares, QR codes, bracketed or spaced-out domains, and any required post template still need a rule source. A spaced-out domain in an announcement shows usage. Treat link format and share eligibility as review items pending clarification. The hashtag guide's example fields are an example. Member pre-approval is outside the checker.

## Proposed matcher behavior

- Use case-insensitive checks for configured keywords and phrases. Check boundaries for whole terms, and use an explicit literal-fragment mode for entries such as email-domain strings. Use Unicode-aware boundaries and original textarea offsets.
- Retain the original draft. Any matching normalization belongs to a derived view with a tested mapping back to original offsets.
- Tokenize hashtags separately from URLs and count occurrences, including duplicates. Compare tags case-insensitively to the official list. Choose a stable behavior for punctuation and URL fragments, cover it with tests, and describe edge cases as app behavior.
- Detect obvious URL strings locally. Treat attachments, native Facebook share cards, link previews, and destination permissions as manual checks because the editor sees plain text. Avoid fetching or auto-linking draft URLs.
- Keep findings linked to their source rule where possible. A clean result describes the completed checks. Moderator decisions remain with group admins.

## Updating a profile

1. Check the current admin source and record its title, verification date, and member-access link if appropriate.
2. Update only the affected rules and raise the content revision. Preserve the distinction between confirmed guidance and review items.
3. Verify a matching and a nonmatching case using synthetic drafts. Review for misplaced post-only rules and duplicates.
4. Share the revised file through the owner's chosen channel. A public static build exposes bundled data. Bundle EPH entries only if their redistribution is approved.
