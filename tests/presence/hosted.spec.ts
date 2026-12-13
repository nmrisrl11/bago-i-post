import { test, expect } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { app, paths } from "../../src/data/content";

const endpoint = "wss://presence.example.test/presence";
const output = "temp/presence-build";

test.beforeAll(() => {
	execFileSync(process.execPath, ["node_modules/vite/bin/vite.js", "build", "--outDir", output], {
		env: { ...process.env, VITE_PRESENCE_URL: endpoint },
	});
});

for (const path of Object.values(paths)) {
	test(`configured production build reconnects on ${path} without sending edits`, async ({
		page,
	}) => {
		// Keep the production-origin simulation offline. Vercel serves analytics outside dist.
		await page.route("**/*", (route) => {
			const url = new URL(route.request().url());
			if (url.origin !== new URL(app.origin).origin) return route.abort();
			if (url.pathname === "/_vercel/insights/script.js") {
				return route.fulfill({ contentType: "application/javascript", body: "" });
			}
			const file = url.pathname.endsWith("/") ? url.pathname + "index.html" : url.pathname;
			return route.fulfill({ path: output + file });
		});
		let attempts = 0;
		const sent: string[] = [];
		await page.routeWebSocket("**/*", (socket) => {
			expect(socket.url()).toBe(endpoint);
			socket.onMessage((message) => sent.push(String(message)));
			if (++attempts === 1) socket.close({ code: 1011 });
			else socket.send(JSON.stringify({ self: 1, slots: [1] }));
		});
		for (const width of [320, 1280]) {
			attempts = 0;
			await page.setViewportSize({ width, height: 800 });
			await page.goto(new URL(path, app.origin).href);
			const draft = page.locator("#draft");
			await draft.fill("Synthetic private text");
			await expect(page.getByRole("button", { name: "1 online" })).toBeVisible();
			await expect(draft).toHaveValue("Synthetic private text");
			expect(attempts).toBe(2);
			expect(sent).toEqual([]);
		}
	});
}
