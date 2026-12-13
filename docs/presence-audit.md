# Local presence audit

December 13, 2026 · Local Chromium and Wrangler · No Cloudflare deployment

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

The room allows two overlapping sockets per session during handover. Invalid messages and heartbeats less than five seconds apart close that socket. Rate limits return HTTP 429 and full or unavailable rooms return 503. Browser WebSockets hide those HTTP responses, so clients use [randomized backoff](architecture.md#local-presence) and hide stale counts. The editor stays usable.

The normal cap is 128 unique sessions. The test Worker lowers it to 20 to check admission and recovery with a 21st browser. Existing visitors retain their places. The extra browser runs outside the traffic sample. The local run returned 503 for overflow, preserved the waiting draft and admitted the browser automatically after departures. Separate session and network burst tests observed 429. These are local results only.

## Thirty-day forecast

Assume one room, ten active minutes per session and one additional connection per ten sessions. Count 20 text heartbeats per session as a conservative estimate. No database reads or writes are required. Extra connection attempts from outages, other applications on the account and unexpected traffic are outside this model.

| Sessions per day | Worker requests per day | Durable Object request equivalents per day | Worker requests in 30 days | Durable Object equivalents in 30 days |
| ---: | ---: | ---: | ---: | ---: |
| 100 | 110 | 210 | 3,300 | 6,300 |
| 1,000 | 1,100 | 2,100 | 33,000 | 63,000 |
| 5,000 | 5,500 | 10,500 | 165,000 | 315,000 |

The [Workers pricing guide](https://developers.cloudflare.com/workers/platform/pricing/) counts the upgrade as one Worker request. The [Durable Objects pricing guide](https://developers.cloudflare.com/durable-objects/platform/pricing/) counts one object connection plus incoming messages at 20 per request equivalent. Outgoing broadcasts have no per-message fee. The Worker checks heartbeat intervals in the object, so heartbeats can add active duration. The estimate includes their request equivalents.

Both request allowances reset daily at 100,000 each on Free. A single object active all day at 0.128 GB would use at most 11,059.2 GB-s of the 13,000 GB-s daily allowance. Actual billed duration depends on hibernation and needs hosted metrics. The model fits the free allocation at $0 for presence alone. Peak demand can hit the app's 128-name limit before daily quotas. Before hosting, verify actual limiter behavior, CPU time, privacy and account-wide consumption.
