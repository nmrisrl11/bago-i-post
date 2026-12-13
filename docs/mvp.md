# Bago I-post — MVP

## Goal

Help a member draft a readable Facebook post or comment, see which published group checks it matches, and copy the draft back to Facebook. Posts should retain ordinary searchable text and a relevant official hashtag.

## Member flow

1. Open the editor and find the active group in Review. El PatronHUB checks apply immediately. Open **View rules** for the current mode.
2. Choose **Post** or **Comment**. Type or paste plain text. Switching modes preserves the draft, removes old findings and prompts a recheck if the draft was checked.
3. Paste to check automatically or select **Check draft** after typing. Show the findings with matched text, a short reason, and the applicable source where available. A user can jump to a reported match.
4. In Post mode, search the official hashtag list and choose a tag to insert. Show the current count and flag a missing official tag or a count above the active limit.
5. Edit and check again. If matches are pending a recheck, say so. Keep **Copy draft** available for nonempty drafts even with findings.
6. Copy the exact current plain text. If clipboard access fails, select the full text in a read-only dialog with manual copy instructions and a Select all action.

## First release

- One responsive editor with post and comment modes, built-in EPH rules, findings, and copy feedback.
- Known keyword checks, official hashtag checks for posts, and review findings for HTTP, HTTPS, `www.` and common bare domains with standard dots when enabled in the profile.
- Empty, unchecked, needs recheck, clean, findings, and copy error states.
- Browser-only rules and draft processing. EPH distribution follows [the rules guide](rules.md).

## Acceptance

| Draft or action | Expected behavior |
| --- | --- |
| Empty or whitespace-only draft | Check and copy are unavailable or explain that text is required |
| Post with one suitable official tag and no findings | Clean result for the active checks |
| Post with three personal tags | Missing official tag finding |
| Post with four tags including an official one | Hashtag count finding |
| Comment with zero hashtags | No hashtag requirement |
| Related form in a post or comment | Show the listed term and select the full matched form. Leave unrelated longer words clear. |
| Draft with a listed word in ordinary usage | Shows the occurrence and links to the source when the profile supplies a URL |
| Draft with a clickable URL under uncertain policy | Review finding with clear wording |
| Draft edited after checking | Previous result is cleared or marked stale |
| Refresh | Draft clears and El PatronHUB checks remain active |
| Clipboard failure | Draft remains available and manual copy is possible |

Preview shows a local group post or comment bubble. Normalize compares Original and Cleaned up before applying whitespace and duplicate post tag cleanup. Clear and one-step undo are available. Three optional templates append to a post. The separate QR tool creates and verifies a PNG locally. Approved link formats and a profile maintenance workflow remain candidates for later releases. See the [roadmap](roadmap.md).
