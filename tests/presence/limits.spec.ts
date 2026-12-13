import { upgrade } from "./upgrade";
import { test, expect } from "@playwright/test";
const url = "ws://127.0.0.1:8788/presence";

test("rejects a third overlapping connection and a burst of repeated session upgrades", async ({
	page,
}) => {
	await page.goto("/");
	await expect(page.getByRole("button", { name: "1 online" })).toBeVisible();
	const protocol = "visitor." + crypto.randomUUID() + ".-1";
	const outcome = await page.evaluate(
		async ({ url, protocol }) => {
			function open() {
				return new Promise<WebSocket | null>((resolve) => {
					const ws = new WebSocket(url, protocol);
					ws.onmessage = () => resolve(ws);
					ws.onerror = () => resolve(null);
				});
			}
			function close(ws: WebSocket) {
				return new Promise<void>((resolve) => {
					ws.onclose = () => resolve();
					ws.close(1000);
				});
			}
			const first = await open(),
				second = await open(),
				third = await open();
			if (!first || !second || third) throw Error("Overlapping connection limit failed");
			await Promise.all([close(first), close(second)]);
			for (let i = 0; i < 24; i++) {
				const ws = await open();
				if (!ws) return i;
				await close(ws);
			}
			return -1;
		},
		{ url, protocol },
	);
	expect(outcome).toBeGreaterThanOrEqual(0);
	expect(await upgrade(protocol)).toBe(429);
	await expect(page.getByRole("button", { name: "1 online" })).toBeVisible();
});

test("drops rapid heartbeats without disturbing another visitor", async ({ page }) => {
	await page.goto("/");
	const code = await page.evaluate(
		(url) =>
			new Promise<number>((resolve) => {
				const ws = new WebSocket(url, "visitor." + crypto.randomUUID() + ".-1");
				ws.onopen = () => {
					ws.send("ping");
					ws.send("ping");
				};
				ws.onclose = (e) => resolve(e.code);
			}),
		url,
	);
	expect(code).toBe(1008);
	await expect(page.getByRole("button", { name: "1 online" })).toBeVisible();
});

test("a flapping server cannot reset the backoff with a short-lived roster", async ({ page }) => {
	await page.clock.install();
	let attempts = 0;
	await page.routeWebSocket(url, (ws) => {
		attempts++;
		ws.send(JSON.stringify({ self: 2, slots: [2] }));
		ws.close({ code: 1013 });
	});
	await page.goto("/");
	await page.locator("#draft").fill("Private test #ask");
	await expect.poll(() => attempts).toBe(1);
	for (let i = 0; i < 6; i++) {
		await page.clock.fastForward(10000);
		await page.locator("#draft").press("End");
		await page.waitForTimeout(100);
	}
	expect(attempts).toBeGreaterThanOrEqual(4);
	expect(attempts).toBeLessThanOrEqual(6);
	await expect(page.locator("#draft")).toHaveValue("Private test #ask");
	await expect(page.getByRole("button", { name: /online/ })).toHaveCount(0);
});
