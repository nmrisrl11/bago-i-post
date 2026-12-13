import { test, expect } from "@playwright/test";
import { upgrade } from "./upgrade";
// Run last because this test intentionally consumes the local network allowance.
test("limits local upgrade bursts even across different sessions", async () => {
	expect(await upgrade("invalid")).toBe(400);
	const statuses: number[] = [];
	for (let batch = 0; batch < 10 && !statuses.includes(429); batch++) {
		const result = await Promise.all(
			Array.from({ length: 10 }, () => upgrade("visitor." + crypto.randomUUID() + ".-1")),
		);
		statuses.push(...result);
	}
	expect(statuses).toContain(429);
});
