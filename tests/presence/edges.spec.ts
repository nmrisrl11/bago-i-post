import { test, expect, devices } from "@playwright/test";

test("an overlapping reconnect never rebroadcasts an unchanged roster to bystanders", async ({
	page,
}) => {
	await page.goto("/");
	await expect(page.getByRole("button", { name: "1 online" })).toBeVisible();
	const { sizes, clean } = await page.evaluate(async () => {
		const url = "ws://127.0.0.1:8788/presence";
		const sizes: number[] = [];
		function open(id: string) {
			return new Promise<WebSocket>((resolve) => {
				const ws = new WebSocket(url, "visitor." + id + ".-1");
				ws.onmessage = (e) => {
					if (id === observer) sizes.push(JSON.parse(e.data).slots.length);
					resolve(ws);
				};
			});
		}
		const observer = crypto.randomUUID(),
			member = crypto.randomUUID();
		const watch = await open(observer);
		const first = await open(member);
		const second = await open(member);
		const clean = await new Promise<{ code: number; wasClean: boolean }>((resolve) => {
			first.onclose = (e) => resolve({ code: e.code, wasClean: e.wasClean });
			first.close(1000);
		});
		await new Promise<void>((resolve) => {
			second.onclose = () => resolve();
			second.close();
		});
		const last = await open(crypto.randomUUID());
		await new Promise<void>((resolve) => {
			watch.onmessage = (e) => {
				if (e.data === "pong") resolve();
				else sizes.push(JSON.parse(e.data).slots.length);
			};
			watch.send("ping");
		});
		last.close();
		watch.close();
		return { sizes, clean };
	});
	expect(clean).toEqual({ code: 1000, wasClean: true });
	expect(sizes).toEqual([2, 3, 2, 3]);
});

test("recovers a malformed temporary session without losing the editor", async ({ page }) => {
	await page.addInitScript(() =>
		sessionStorage.setItem(
			"bago-i-post-presence",
			JSON.stringify({ id: crypto.randomUUID(), slot: 99999 }),
		),
	);
	await page.goto("/");
	await page.locator("#draft").fill("Synthetic example");
	await expect(page.getByRole("button", { name: "1 online" })).toBeVisible();
	await expect(page.locator("#draft")).toHaveValue("Synthetic example");
});

test("mobile lifecycle resumes after repeated backgrounding with storage blocked", async ({
	browser,
	baseURL,
}) => {
	const mobile = await browser.newPage({ ...devices["Pixel 7"], baseURL });
	try {
		await mobile.addInitScript(() =>
			Object.defineProperty(window, "sessionStorage", {
				get() {
					throw new DOMException("Blocked", "SecurityError");
				},
			}),
		);
		await mobile.goto("/fil/");
		const toggle = mobile.getByRole("button", { name: "1 online" });
		await toggle.click({ timeout: 8000 });
		const name = await mobile.getByRole("dialog").getByRole("listitem").first().innerText();
		await mobile.keyboard.press("Escape");
		await mobile.locator("#draft").fill("Halimbawa");
		for (let i = 0; i < 3; i++) {
			await mobile.evaluate(() =>
				window.dispatchEvent(new PageTransitionEvent("pagehide", { persisted: true })),
			);
			await expect(toggle).toHaveCount(0);
			await mobile.evaluate(() =>
				window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true })),
			);
			await expect(toggle).toBeVisible();
		}
		await toggle.click();
		expect(await mobile.getByRole("dialog").getByRole("listitem").first().innerText()).toBe(name);
		await expect(mobile.locator("#draft")).toHaveValue("Halimbawa");
	} finally {
		await mobile.close();
	}
});

test("reconnects a silent socket and retains the editor after a missed heartbeat", async ({
	page,
}) => {
	await page.clock.install();
	let attempts = 0;
	await page.routeWebSocket("ws://127.0.0.1:8788/presence", (ws) => {
		attempts++;
		if (attempts === 1) ws.send(JSON.stringify({ self: 8, slots: [8] }));
		else ws.connectToServer();
	});
	await page.goto("/");
	const toggle = page.getByRole("button", { name: "1 online" });
	await expect(toggle).toBeVisible();
	await page.locator("#draft").fill("Synthetic draft");
	await page.clock.fastForward(30000);
	await page.clock.fastForward(30000);
	await expect(toggle).toHaveCount(0);
	await page.clock.fastForward(2000);
	await expect(toggle).toBeVisible();
	expect(attempts).toBe(2);
	await expect(page.locator("#draft")).toHaveValue("Synthetic draft");
});
