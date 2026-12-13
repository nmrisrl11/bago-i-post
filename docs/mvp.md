# Bago I-post — MVP

## Goal

Help a member draft a readable Facebook post or comment, see which published group checks it matches, and copy the draft back to Facebook. Posts should retain ordinary searchable text and a relevant official hashtag.

## Member flow

1. Open the editor and see the active rules profile. First-time visitors can try an explicitly labeled sample or load a locally shared group profile.
2. Choose **Post** or **Comment**. Type or paste plain text. Switching modes preserves the draft and clears stale results.
3. Select **Check draft**. Show the findings with matched text, a short reason, and the applicable source where available. A user can jump to a reported match.
4. In Post mode, search the official hashtag list and choose a tag to insert. Show the current count and flag a missing official tag or a count above the active limit.
5. Edit and check again. If matches are pending a recheck, say so. Keep **Copy draft** available for nonempty drafts even with findings.
6. Copy the exact current plain text. If clipboard access fails, keep the text selected or give clear manual-copy instructions.

## First release

- One responsive editor with post and comment modes, a profile selector where applicable, findings, and copy feedback.
- Known keyword checks, official hashtag checks for posts, and clickable link detection with review-only outcomes when policy is unclear.
- Empty, unchecked, needs recheck, clean, findings, import error, and copy error states.
- Browser-only rules and draft processing. A synthetic sample profile is suitable for public builds. EPH distribution follows [the rules guide](rules.md).

## Acceptance

| Draft or action | Expected behavior |
| --- | --- |
| Empty or whitespace-only draft | Check and copy are unavailable or explain that text is required |
| Post with one suitable official tag and no findings | Clean result for the active checks |
| Post with three personal tags | Missing official tag finding |
| Post with four tags including an official one | Hashtag count finding |
| Comment with zero hashtags | No hashtag requirement |
| Draft with a listed word in ordinary usage | Shows the occurrence and its source without asserting a moderation outcome |
| Draft with a clickable URL under uncertain policy | Review finding with clear wording |
| Draft edited after checking | Previous result is cleared or marked stale |
| Invalid profile import | Describes the issue and keeps the previously active profile |
| Clipboard failure | Draft remains available and manual copy is possible |

Rich-text styling, QR and non-clickable link formatting, templates, login, cloud sync, automated publishing, and an admin portal are candidates for later releases.
