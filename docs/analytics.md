# Action counts

Vercel counts page views. [The editor](../src/lib/analytics.ts) sends selected actions directly to the [PostHog capture API](https://posthog.com/docs/api/capture) without an SDK. Filter the shared project by `app = bago-i-post` and use total event counts. Each event has a fresh random ID, so unique users, retention and user funnels would be misleading.

## Events

Every event includes `language` (`en` or `fil`). Editor events also carry `mode` (`post` or `comment`). QR downloads omit mode.

| Event | Counted when |
| --- | --- |
| `draft_check_requested` | The member chooses Check draft, including repeat checks. |
| `paste_check_requested` | Pasting changes the draft and triggers a nonblank check. |
| `draft_copied` | The current clipboard write succeeds. |
| `manual_copy_offered` | The current write fails and the manual copy dialog opens. Manual completion is unknown. |
| `rules_opened` | View rules opens. |
| `preview_opened` | A draft preview opens. |
| `normalization_applied` | The member applies cleanup changes. |
| `template_inserted` | A template is inserted. |
| `hashtag_inserted` | A tag is inserted from the picker. |
| `qr_download_requested` | The member activates Download PNG. The browser controls the save. |

Typing, automatic rechecks after edits, stale clipboard responses and dialog closes send no events. No draft text, lengths, findings, clipboard contents, terms, tag values, template names, QR data, URLs or presence IDs are included. Requests omit credentials and referrers, disable person profiles and GeoIP enrichment and never retry. Offline use, Global Privacy Control, Do Not Track and browser blocking can reduce totals.

## Dashboard

The pinned **Bago I-post Draft Activity** dashboard uses four SQL insights. Each reads events where `properties.app = 'bago-i-post'` and the timestamp falls within the last 30 days. The rolling window includes partial days at both ends.

| Insight | What to read |
| --- | --- |
| Activity Totals | Total checks equal button checks plus paste checks. Copies, manual prompts and QR requests have separate counts. |
| Daily Checks and Copy Outcomes | Daily checks, successful writes and manual prompts. Days without events show zero. |
| Checks and Copies by Language and Mode | Compare English and Filipino in Post and Comment. Language means the interface language. |
| Writing Tools | Counts of rules and preview opens, applied cleanups, template insertions and hashtag insertions. |

A zero total can also mean delivery is blocked or the integration has not been deployed. Confirm receipt with a synthetic action before interpreting usage.

## Production setup and verification

1. Set `VITE_POSTHOG_KEY` to the public project token and `VITE_POSTHOG_REGION` to `us` (default) or `eu` in Vercel Production. The gated main build pulls these settings. Vite exposes the token in the bundle. Never use a personal API key. Remove the token and rebuild to disable capture.
2. Direct requests expose the network IP to the endpoint. The owner confirmed that [Discard client IP data](https://posthog.com/docs/privacy/data-storage) is enabled across the shared project. PostHog can process IP addresses before discarding them. It does not store them with events.
3. Run `npm test` for payload and suppression checks. Localhost and preview origins skip capture even with a token.
4. After an owner-approved deployment, use synthetic text on both language routes. Inspect the POST bodies and confirm matching events in PostHog with the app filter. Verify that typing sends nothing, blocked requests leave the editor usable and Vercel still receives only page views.
