# Presence audit

## Local roster review

December 13, 2026 · The [browser regression](../tests/presence/live.spec.ts) checks the slogan and footer height as visitor counts cross 5, 10 and 100 and reach all 128 codenames. At 320 × 568 with doubled text, the longest name wraps above the self label. End exposes the final row, and Escape returns focus. A local Worker handled 20 independent browsers in the stress suite. Full-capacity UI checks used synthetic roster messages.

On a cold simulated Slow 4G connection, the delayed first snapshot shifted the mobile slogan 58 px and added 44 px to the Filipino tablet footer. The [presence control](../src/features/presence/presence.tsx) now reserves the trigger dimensions whenever the service is configured. A disconnected service leaves blank space. A count change can still add a glyph without moving the trigger.

| Route and width | Presence-only CLS before → after | Full scripted flow before → after |
| --- | --- | --- |
| English 390 | 0.001927 → 0.000039 | 0.093745 → 0.093745 |
| Filipino 390 | 0.001927 → 0.000039 | 0.093406 → 0.093406 |
| English 768 | 0.000163 → 0.000014 | 0.063377 → 0.063377 |
| Filipino 768 | 0.012257 → 0.000014 | 0.083498 → 0.063377 |
| English 1440 | 0.000053 → 0.000006 | 0.004969 → 0.004969 |
| Filipino 1440 | 0.000053 → 0.000006 | 0.005063 → 0.005063 |

Initial page load scored zero in each run before the delayed first snapshot. The full flow includes automated replacements between short drafts and 100 multiline links, changing findings, typing and opening dialogs. Programmatic fills can register as shifts without recent keyboard input. The textarea intentionally grows and shrinks. These are local Chromium measurements rather than field data.

## Original baseline

December 13, 2026 · Local Chromium and Wrangler measurements followed by [hosted verification](#hosted-verification)

## Reproduce

Run `npm run test:presence` for the complete suite or `npm run test:presence -- stress.spec.ts` for the traffic sample. The [stress test](../tests/presence/stress.spec.ts) launches four batches of five isolated browser profiles. It waits for real 30-second heartbeats, reloads one visitor five times, then closes ten visitors and another nine. It checks the roster in every remaining browser after each phase.

The counters include only application payload bytes on the local presence socket. They exclude upgrade headers, WebSocket framing, protocol control frames, TLS, IP, retransmissions, Vite traffic and page assets. They do not record message bodies or session IDs. Slot numbers and simultaneous disconnect timing can change byte totals. The mobile checks simulate lifecycle events in Chromium. Hardware sleep and actual radio loss still need device tests.

## Measured WebSocket traffic

| Phase | Upgrades | Messages up | Bytes up | Messages down | Bytes down |
| --- | ---: | ---: | ---: | ---: | ---: |
| 20 visitors join | 20 | 0 | 0 | 210 | 13459 |
| Heartbeat cycle | 0 | 20 | 80 | 20 | 80 |
| Five reloads | 5 | 0 | 0 | 195 | 15820 |
| 19 visitors leave | 0 | 0 | 0 | 109 | 7027 |

Total application payload across all connections was 36466 bytes. One ping and one pong cost eight bytes per visitor every 30 seconds. With 20 continuously active visitors, heartbeats alone would transfer 19,200 bytes per hour in both directions combined. Membership changes account for most of the traffic in this short run.

As a separate illustrative scenario, keeping 20 active visitors around the clock with one replacement every 30 seconds gives 86,400 replacements in 30 days. Using the observed average of 3164 bytes per reload as a proxy for each departure and arrival, the monthly payload is approximately 287.2 MB across the entire room, including heartbeats. This assumes stable occupancy and staggered turnover. It is not a measurement of network bills or device data usage.

## Fixes verified

- An overlapping socket previously triggered two unnecessary broadcasts to an observer. The Worker now skips unchanged rosters and still sends the joining socket its initial state.
- The Worker replies to the close handshake explicitly. The browser observed a clean 1000 close after the fix. See [Cloudflare close handling](https://developers.cloudflare.com/durable-objects/api/base/#websocketclose).
- Out-of-range slots in session storage are discarded. Unchanged roster updates no longer rewrite the same identity to session storage.
- The [edge tests](../tests/presence/edges.spec.ts) also verify mobile lifecycle recovery without session storage and reconnection when a socket stops responding.

## Connection limits

The local Worker requires the expected origin, path and session protocol. It uses the connecting IP address for a coarse limit of 48 upgrade attempts per 10 seconds and the temporary session key for 12 per minute. These [Cloudflare rate limit bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/) are approximate per location. A shared network may hit the address limit during a burst. A rejected request still reaches the Worker. These controls cannot enforce an account-wide spending ceiling.

The room allows two overlapping sockets per session during handover. Invalid messages and heartbeats less than five seconds apart close that socket. Rate limits return HTTP 429 and full or unavailable rooms return 503. Browser WebSockets hide those HTTP responses, so clients use [randomized backoff](architecture.md#presence) and hide stale counts. The editor stays usable.

The normal cap is 128 unique sessions. The test Worker lowers it to 20 to check admission and recovery with a 21st browser. Existing visitors retain their places. The extra browser runs outside the traffic sample. The local run returned 503 for overflow, preserved the waiting draft and admitted the browser automatically after departures. Separate session and network burst tests observed 429. These are local results only.

## Thirty-day forecast

Assume one room, ten active minutes per session and one additional connection per ten sessions. Count 20 text heartbeats per session as a conservative estimate. No database reads or writes are required. Extra connection attempts from outages, other applications on the account and unexpected traffic are outside this model.

| Sessions per day | Worker requests per day | Durable Object request equivalents per day | Worker requests in 30 days | Durable Object equivalents in 30 days |
| ---: | ---: | ---: | ---: | ---: |
| 100 | 110 | 210 | 3,300 | 6,300 |
| 1,000 | 1,100 | 2,100 | 33,000 | 63,000 |
| 5,000 | 5,500 | 10,500 | 165,000 | 315,000 |

The [Workers pricing guide](https://developers.cloudflare.com/workers/platform/pricing/) counts the upgrade as one Worker request. The [Durable Objects pricing guide](https://developers.cloudflare.com/durable-objects/platform/pricing/) counts one object connection plus incoming messages at 20 per request equivalent. Outgoing broadcasts have no per-message fee. The Worker checks heartbeat intervals in the object, so heartbeats can add active duration. The estimate includes their request equivalents.

Both request allowances reset daily at 100,000 each on Free. A single object active all day at 0.128 GB would use at most 11,059.2 GB-s of the 13,000 GB-s daily allowance. Actual billed duration depends on hibernation and needs hosted metrics. The model fits the free allocation at $0 for presence alone. Peak demand can hit the app's 128-name limit before daily quotas. Before public activation, review actual limiter behavior, CPU time, privacy and account-wide consumption.

## Hosted verification

On December 13, 2026, Wrangler deployed version `c459bd32-54a6-4cf3-8fc7-0fffe2a208f8` to [bago-i-post-presence](https://bago-i-post-presence.nmrisrl-dev.workers.dev/health). The endpoint is `wss://bago-i-post-presence.nmrisrl-dev.workers.dev/presence`. Vercel Production had no environment variables and neither public page loaded a presence client.

Live synthetic checks returned 200 for health, 403 for a loopback origin, 400 for an invalid protocol and 429 for a third simultaneous socket on one session. Two sessions saw roster changes. A rapid second ping closed with 1008. A reconnect requesting the previous slot retained it and closed cleanly. A session ID alone does not guarantee the previous slot.

An isolated Chromium build served local files under the canonical origin and connected to the real Worker. English and Filipino sessions shared the roster. A duplicate tab reused the first connection. Offline recovery took one replacement connection. The draft survived and the only two outgoing frames were heartbeats.

The 429 above exercises the overlap cap. The following tests isolate each binding from that cap.

## Hosted limits and usage

December 13, 2026 · Worker version above · Public presence disabled

Synthetic WebSocket upgrades went through the Singapore (SIN) location from one shared network. The test closed each accepted session promptly. It stopped each burst at the first batch containing a rejection. No session keys, addresses or draft text were recorded in the results.

| Test | Configured limit | Observed | Recovery |
| --- | --- | --- | --- |
| Same session, sequential attempts spaced by at least 400 ms | 12 per 60 s | 13 accepted, then 429 with Retry-After 60 in 8.85 s | 101 at least 65 s after the first attempt |
| Different sessions, batches of five after a 12 s pause | 48 per 10 s | 49 accepted and one 429 with Retry-After 10 in 2.55 s | 101 after a 12 s pause |

The distinct Retry-After values and isolated sequences distinguish both bindings from the overlap cap. Each allowed one extra upgrade in this run, consistent with [Cloudflare’s approximate per-location counters](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/). Keep the existing thresholds. A burst on shared Wi-Fi can temporarily hide the roster for new visitors. Neither threshold is a global cap. A separate minute-long connection answered both 30-second heartbeats and closed with code 1000.

Cloudflare GraphQL analytics for the UTC day to date returned 95 requests and zero execution errors both account-wide and for the named Worker. Worker CPU time was 0.480 ms at p50, 0.749 ms at p95 and 0.992 ms at p99. This snapshot includes earlier verification. It is neither a peak-load benchmark nor a billing statement. HTTP 429 responses are intentional and do not count as execution errors.

The dashboard confirmed Workers Free with 100,000 daily Worker requests, 100,000 daily Durable Object request equivalents and 13,000 GB-s daily duration. The Workers overview showed 91 requests before the final API reading. The final API snapshot represents 0.095% of the daily Worker request allowance.

## Durable Object telemetry

The first dashboard reading showed 0 GB-sec and no recent invocations. Both enabled GraphQL datasets initially returned empty results. By 10:59 UTC, Cloudflare had populated the earlier events without a deployment or settings change. The evidence indicates a reporting delay. The exact delay is unknown.

For December 13, 2026 from 10:40 inclusive to 10:58 exclusive UTC, account and PresenceRoom namespace queries agreed. The 83 Worker subrequests matched 83 Durable Object HTTP invocations, including the same counts in each minute. These are synthetic verification sessions.

| Measured in Cloudflare Analytics | Result |
| --- | ---: |
| Active time | 167.992 ms |
| CPU time | 42.988 ms total |
| Duration | 0.021502976 GB-s |
| CPU limit, memory limit and fatal internal errors | 0 each |
| SQL rows read or written | 0 |
| Outbound WebSocket messages | 315 |
| Successful hibernation events | 90 of 90 |

Duration was about 0.000165% of the daily Free allowance. The isolated 10:52–10:53 UTC minutes covering the clean one-minute test contributed 0.002227072 GB-s and 1.219 ms of CPU. Its HTTP invocation and three hibernation events succeeded. Both heartbeats returned and the test client observed close code 1000.

Cloudflare counted 54 clientDisconnected and 22 responseStreamDisconnected HTTP outcomes as errors. The other seven HTTP outcomes succeeded. Of those 76 disconnects, 64 coincided with all 62 accepted burst upgrades and the two recovery checks at 10:49–10:50 UTC. The probes ended connections immediately. The other 12 occurred during mixed connection and interruption tests at 10:45–10:46 UTC. Aggregates cannot identify the cause of each disconnect. Keep disconnects separate from handler failures when reviewing future sessions.

To repeat the check, query [Cloudflare GraphQL analytics](https://developers.cloudflare.com/durable-objects/observability/metrics-and-analytics/) for a fixed UTC interval. Compare account totals with the namespace filter. Group durableObjectsInvocationsAdaptiveGroups by datetimeMinute, type and status. Sum activeTime, cpuTime, duration and error counters in durableObjectsPeriodicGroups. Convert microseconds to milliseconds and cross-check duration against active seconds multiplied by 0.128 GB. Compare HTTP totals with workersInvocationsAdaptive subrequests for this Worker. If recent data is empty, repeat the same interval after ingestion.

With the Hibernation API, incoming messages appear among invocation events even when the periodic inbound counter is zero. The 173 invocation events are analytics counts. [Billing](https://developers.cloudflare.com/durable-objects/platform/pricing/) applies separate rules to incoming messages. These measurements do not establish a production traffic forecast or an invoice.

During this audit both public bundles omitted the socket client and Vercel Production had no environment variables. After verification, the owner approved [activation](development.md#hosted-presence) and VITE_PRESENCE_URL was set for Production only.
