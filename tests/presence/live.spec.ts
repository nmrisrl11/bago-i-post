import { codenames } from "../../src/data/codenames";
import { app } from "../../src/data/content";
import { test, expect } from "@playwright/test";

test("counts visitors across locales without transmitting edits, then recovers from offline and idle", async ({
	page,
	browser,
	context,
}) => {
	const sent: string[] = [];
	page.on("websocket", (ws) => {
		if (ws.url().endsWith("/presence")) ws.on("framesent", (e) => sent.push(String(e.payload)));
	});
	await page.clock.install();
	await page.goto("/");
	const toggle = page.getByRole("button", { name: /^\d+ online$/ });
	await expect(toggle).toHaveText("1 online");
	const other = await browser.newPage({
		viewport: { width: 320, height: 640 },
		colorScheme: "dark",
		hasTouch: true,
	});
	await other.goto("http://127.0.0.1:5178/fil/");
	await expect(toggle).toHaveText("2 online");
	await toggle.press("Enter");
	const list = page.getByRole("dialog", { name: "Online now" });
	await expect(list.getByRole("listitem")).toHaveCount(2);
	await other.getByRole("button", { name: "2 online" }).click();
	const mobile = other.getByRole("dialog", { name: "Online ngayon" });
	await expect(mobile.getByText("Ikaw")).toBeVisible();
	await expect(mobile.getByRole("listitem").last()).toHaveText(
		(await list.getByRole("listitem").first().innerText()).split("You")[0].trim(),
	);
	expect(await other.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
	const name = await list.getByRole("listitem").first().locator("span").first().innerText();
	await page.keyboard.press("Escape");
	await expect(toggle).toBeFocused();
	const draft = page.locator("#draft");
	await draft.fill("Synthetic private text #ask");
	await page.clock.fastForward(31000);
	await expect.poll(() => sent).toEqual(["ping"]);
	await context.setOffline(true);
	await expect(toggle).toHaveCount(0);
	await expect(other.getByRole("button", { name: "1 online" })).toBeVisible();
	await page.getByRole("button", { name: "Check draft" }).click();
	await context.setOffline(false);
	await expect(toggle).toHaveText("2 online");
	await page.clock.fastForward(121000);
	await expect(toggle).toHaveCount(0);
	await draft.press("End");
	await expect(toggle).toHaveText("2 online");
	await toggle.click();
	await expect(list.getByRole("listitem").first()).toContainText(name);
	await page.keyboard.press("Escape");
	await expect(draft).toHaveValue("Synthetic private text #ask");
	expect(sent.every((frame) => frame === "ping")).toBeTruthy();
	await other.close();
	await expect(toggle).toHaveText("1 online");
});

test("rejects unrelated origins", async ({ request }) => {
	const result = await request.get("http://127.0.0.1:8788/presence", {
		headers: { Origin: new URL(app.origin).origin },
	});
	expect(result.status()).toBe(403);
});

test("recovers from a dropped socket without touching the draft", async ({ page }) => {
	let attempts = 0;
	await page.routeWebSocket("ws://127.0.0.1:8788/presence", (ws) => {
		attempts++;
		if (attempts === 1) {
			ws.close({ code: 1011 });
			return;
		}
		ws.connectToServer();
	});
	await page.goto("/");
	await page.locator("#draft").fill("Local example");
	await expect(page.getByRole("button", { name: "1 online" })).toBeVisible();
	expect(attempts).toBe(2);
	await expect(page.locator("#draft")).toHaveValue("Local example");
});

test("closes a connection sending arbitrary content", async ({ page }) => {
	await page.goto("/");
	const result = await page.evaluate(
		() =>
			new Promise<number>((resolve) => {
				const socket = new WebSocket(
					"ws://127.0.0.1:8788/presence",
					"visitor." + crypto.randomUUID() + ".-1",
				);
				socket.onopen = () => socket.send("unsupported");
				socket.onclose = (event) => resolve(event.code);
			}),
	);
	expect(result).toBe(1008);
});

test("shares one connection across tabs, transfers ownership and retains the name on reload", async ({
	page,
	context,
}) => {
	let sockets = 0;
	function track(p: typeof page) {
		p.on("websocket", (ws) => {
			if (ws.url().endsWith("/presence")) sockets++;
		});
	}
	track(page);
	await page.goto("/");
	const toggle = page.getByRole("button", { name: "1 online" });
	await toggle.click({ timeout: 6000 });
	const self = page.getByRole("dialog").getByRole("listitem").first();
	const name = await self.locator("span").first().innerText();
	expect(name).toMatch(/^\p{L}+$/u);
	await expect(self.locator("svg")).toHaveCount(1);
	const tab = await context.newPage();
	track(tab);
	await tab.goto("/fil/");
	const second = tab.getByRole("button", { name: "1 online" });
	await second.click({ timeout: 6000 });
	await expect(tab.getByRole("listitem").filter({ hasText: "Ikaw" })).toContainText(name);
	expect(sockets).toBe(1);
	await page.close();
	await expect.poll(() => sockets).toBe(2);
	await expect(second).toBeVisible();
	await tab.reload();
	await second.click({ timeout: 6000 });
	await expect(tab.getByRole("listitem").filter({ hasText: "Ikaw" })).toContainText(name);
});

test("keeps the footer steady and the full roster readable at double text size", async ({
	page,
}) => {
	await page.setViewportSize({ width: 320, height: 568 });
	const self = codenames.indexOf("Bukangliwayway");
	const slots = codenames.map((_, index) => index).filter((index) => index !== self);
	let update: (count: number) => void;
	await page.routeWebSocket("ws://127.0.0.1:8788/presence", (socket) => {
		update = (count) =>
			socket.send(JSON.stringify({ self, slots: [self, ...slots.slice(0, count - 1)] }));
	});
	await page.goto("/fil/");
	const footer = page.getByRole("contentinfo");
	const slogan = footer.getByText(app.slogan);
	await expect(slogan).toBeVisible();
	await page.evaluate(() => document.fonts.ready);
	await expect.poll(() => typeof update).toBe("function");
	for (const width of [390, 768, 1440, 320]) {
		await page.setViewportSize({ width, height: 568 });
		const before = await slogan.boundingBox();
		const height = await footer.evaluate((el) => el.getBoundingClientRect().height);
		for (const count of [1, 5, 6, 9, 10, 99, 100, codenames.length]) {
			update!(count);
			await expect(
				footer.getByRole("button", { name: count + " online", exact: true }),
			).toBeVisible();
			expect(await slogan.boundingBox()).toEqual(before);
			expect(await footer.evaluate((el) => el.getBoundingClientRect().height)).toBe(height);
		}
	}
	await page.addStyleTag({ content: "html {font-size:200% !important}" });
	const trigger = footer.getByRole("button", { name: /online$/ });
	await trigger.press("Enter");
	const list = page.getByRole("dialog").getByRole("list");
	await expect(list).toBeFocused();
	const rows = list.getByRole("listitem");
	await expect(rows).toHaveCount(codenames.length);
	await expect(rows.first()).toContainText(codenames[self]);
	await expect(rows.first().getByText("Ikaw")).toBeInViewport({ ratio: 1 });
	expect(await list.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
	await list.press("End");
	await expect(rows.last()).toBeInViewport({ ratio: 0.98 });
	await page.keyboard.press("Escape");
	await expect(trigger).toBeFocused();
});

test("keeps a long roster keyboard scrollable on a narrow screen", async ({ page }, testInfo) => {
	await page.setViewportSize({ width: 320, height: 640 });
	await page.emulateMedia({ colorScheme: "dark" });
	await page.routeWebSocket("ws://127.0.0.1:8788/presence", (ws) =>
		ws.send(JSON.stringify({ self: 50, slots: [50, 5, 25, 92, 107, 34, 9, 29, 68] })),
	);
	await page.goto("/");
	await page.getByRole("button", { name: "9 online" }).press("Enter");
	const dialog = page.getByRole("dialog", { name: "Online now" });
	const list = dialog.getByRole("list");
	await expect(list).toBeFocused();
	await expect(list.getByRole("listitem")).toHaveCount(9);
	await expect(list.getByRole("listitem").first()).toContainText("Hiraya");
	await page.screenshot({ path: testInfo.outputPath("phone.png") });
	await list.press("End");
	await expect.poll(() => list.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
	await page.keyboard.press("Escape");
	await page.setViewportSize({ width: 1280, height: 900 });
	await page.emulateMedia({ colorScheme: "light" });
	await page.getByRole("button", { name: "9 online" }).click();
	await expect(dialog).toBeVisible();
	await page.screenshot({ path: testInfo.outputPath("desktop.png") });
});

test("keeps the same identity when a pasted URL opens after the original tab is hidden", async ({
	page,
	context,
}) => {
	await page.goto("/");
	const toggle = page.getByRole("button", { name: "1 online" });
	await toggle.click({ timeout: 6000 });
	const self = page.getByRole("dialog").getByRole("listitem").first();
	const name = await self.locator("span").first().innerText();
	const avatar = await self.locator("svg").evaluate((svg) => svg.outerHTML);
	const url = page.url();
	// Headless Chromium treats both pages as visible. Simulate switching away before navigation.
	await page.evaluate(() => {
		Object.defineProperty(document, "hidden", { configurable: true, value: true });
		document.dispatchEvent(new Event("visibilitychange"));
	});
	await expect(toggle).toHaveCount(0);
	const tab = await context.newPage();
	await tab.goto(url);
	await tab.getByRole("button", { name: "1 online" }).click({ timeout: 6000 });
	const row = tab.getByRole("dialog").getByRole("listitem").first();
	expect(await row.locator("span").first().innerText()).toBe(name);
	expect(await row.locator("svg").evaluate((svg) => svg.outerHTML)).toBe(avatar);
	await page.evaluate(() => {
		Reflect.deleteProperty(document, "hidden");
		document.dispatchEvent(new Event("visibilitychange"));
	});
	await expect(toggle).toBeVisible();
	await expect(tab.getByRole("button", { name: "1 online" })).toBeVisible();
});
