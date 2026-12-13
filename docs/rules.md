# Bago I-post — Group rules and profile maintenance

## El PatronHUB source review

The owner supplied three private Facebook guide posts. They were reviewed in Brave on December 13, 2026. Titles below identify the sources for the initial EPH profile. Keep the original source references in private maintainer notes. The built-in profile is publicly readable.

| Guide | Verified detail | Product treatment |
| --- | --- | --- |
| Keyword announcement | The admin says a trigger can lead to deletion or a request to edit. The posted screenshot includes ordinary words and email-domain strings. | Flag matches against the captured entries. Treat actual moderation and match behavior as unknown. |
| Hashtag Guide | Posts need a relevant official hashtag and allow at most three total. Up to two extra tags may be personalized. The admin asks members to avoid copying their example personal tag. | Check membership and count in Post mode. Offer the reviewed official list for insertion. Relevance remains a member judgment. |
| Posting Guidelines | The admin reinstated pictures and thumbnails for movies, TV series, and apps, and asked members to be especially careful in comments. The recordkeeping request addresses contributors. | Include thumbnail guidance only where useful. Give no general Excel requirement. |

### Pending confirmation

The owner wants the checker to warn about links in both posts and comments. This is the app’s policy. The supplied guides do not explicitly establish a blanket admin ban. Native Facebook shares from outside the group still require manual review. A template is optional. Member pre-approval is outside the checker. The standalone QR tool does not change findings or submit anything to Facebook.

## Implemented checks

- Keyword checks are case-insensitive. Whole-term matches use Unicode-aware boundaries. Revision 2 adds 43 explicitly selected forms to the 52 source entries. These extra forms are app warnings, not verified Facebook triggers. The checker uses complete forms rather than matching arbitrary word endings. For example, “kills” and “killed” match “kill” while “skills” does not. Literal fragments can match inside longer text, which is useful for entries such as email-domain strings.
- Matching preserves the draft and uses offsets into the original textarea text.
- Post mode counts hashtag occurrences, including duplicates, toward the total limit. It compares tags to the official list case-insensitively and counts distinct official tags toward the minimum. URL fragments are excluded from the hashtag count.
- Link checks flag HTTP(S), www and common bare domains in enabled modes. Bare text such as `example[.]com` or `example . com` stays unflagged in both modes. The checker does not reconstruct domains from these separators. Explicit HTTP(S) and www prefixes still trigger normal link detection. URL fragments are excluded from hashtag counting. Detection is heuristic, excludes ordinary email domains and does not predict whether Facebook will create a clickable link. A profile may prohibit links, request review or disable the check for each mode. The checker works from the draft without fetching URLs. Attachments, native Facebook share cards, link previews, and destination permissions require manual review.
- Findings show a source link when the profile includes one for the matched rule. A clean result describes the active checks. Group admins make moderation decisions.

## Built-in profile and edits

The built-in El PatronHUB profile contains the 52 visible screenshot entries and 70 distinct tags from the official section of the supplied guide. It excludes personal examples. The two email suffixes use fragment matching. Other entries use whole terms in both modes. The sources provide no approved replacements. Vite validates [eph.json](../src/lib/rules/eph.json) before starting development or building the site. Members can browse the list through **View rules**. Searching a related form shows the listed term and its checked forms. Official group posts take precedence.

The tag picker reserves remaining slots for the official minimum. Pasted text may exceed the cap and receives a finding. **Normalize** previews whitespace cleanup and case-insensitive duplicate post tag removal, preserving the first occurrence. Both modes trim each line and the outer edges, reduce runs of spaces and tabs to a single space, and keep at most one blank line between paragraphs. Comments retain repeated tags. The comparison uses the same proposed text that Apply changes inserts. Members choose relevant tags, review terms and remove individual links explicitly. Every applied edit rechecks remaining nonempty text.

## Updating a profile

1. Check the current admin source and record its title, verification date, and member-access link if appropriate.
2. Update only the affected rules and raise the content revision. Preserve the distinction between confirmed guidance and review items.
3. Verify a matching and a nonmatching case using synthetic drafts. Review for misplaced post-only rules and duplicates.
4. Rebuild the app and verify the updated rules. Anyone with access to the build can read the lists. The profile is also in public Git history. Redistribution permission remains unconfirmed. Consult the group admins before further distribution. Keep original guides and tracking URLs private.
