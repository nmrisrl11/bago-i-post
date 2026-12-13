import { expect, test } from "@playwright/test";
import { app, locales, paths } from "../../src/data/content";

for (const language of ["en", "fil"] as const) {
	const copy = locales[language],
		path = paths[language];
	test(
		language + " missing page returns to the editor and About links to source",
		async ({ page, isMobile }) => {
			if (isMobile) await page.setViewportSize({ width: 320, height: 568 });
			const response = await page.goto(path + "missing");
			expect(response?.status()).toBe(404);
			await expect(page.locator("body")).not.toContainText("404");
			await expect(page.getByText(copy.errors.detail)).toBeVisible();
			await expect(page.getByRole("heading")).toHaveText(copy.errors.missing);
			await page.getByRole("link", { name: copy.errors.home }).click();
			await expect(page.locator('meta[name="google-site-verification"]')).toHaveAttribute(
				"content",
				app.googleVerification,
			);
			await page.getByRole("button", { name: copy.about.title, exact: true }).click();
			await expect(page.getByRole("dialog")).toContainText("MIT License");
			await expect(page.getByRole("link", { name: copy.repository })).toHaveAttribute(
				"href",
				app.repository,
			);
			expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
				true,
			);
		},
	);
	test(language + " failed script offers retry", async ({ page, isMobile }) => {
		if (isMobile) {
			await page.setViewportSize({ width: 320, height: 568 });
			await page.route("**/assets/*.css", (route) => route.abort(), { times: 1 });
		}
		await page.route("**/assets/index-*.js", (route) => route.abort(), { times: 1 });
		await page.goto(path);
		await expect(page.getByRole("heading")).toHaveText(copy.errors.load);
		await expect(page.getByText(copy.errors.hint)).toBeVisible();
		const centered = await page.locator(".error-content").evaluate((el) => {
			const rect = el.getBoundingClientRect();
			return (
				Math.abs(rect.top + rect.height / 2 - innerHeight / 2) < 2 &&
				el.scrollWidth <= el.clientWidth
			);
		});
		expect(centered).toBe(true);
		await page.getByRole("link", { name: copy.errors.retry }).click();
		await expect(page.locator("textarea")).toBeVisible();
	});
	test(language + " recovery keeps the draft in memory", async ({ page, isMobile }) => {
		if (isMobile) await page.setViewportSize({ width: 320, height: 568 });
		await page.goto(path);
		const text = "  Synthetic example\nwith whitespace  ";
		await page.locator("textarea").fill(text);
		await page.evaluate((value) => {
			const matchAll = String.prototype.matchAll;
			String.prototype.matchAll = new Proxy(matchAll, {
				apply(target, self, args) {
					if (String(self) === value) throw new Error("Simulated render failure");
					return Reflect.apply(target, self, args);
				},
			});
			Object.assign(window, {
				restoreMatcher: () => {
					String.prototype.matchAll = matchAll;
				},
			});
		}, text);
		await page.getByRole("button", { name: copy.checkDraft }).click();
		await expect(page.getByRole("heading")).toHaveText(copy.errors.saved);
		await expect(page.getByText(copy.errors.recover)).toBeVisible();
		await expect(page.locator("textarea[readonly]")).toHaveValue(text);
		await page.evaluate(() => Reflect.get(window, "restoreMatcher")());
		await page.getByRole("button", { name: copy.errors.retry }).click();
		await expect(page.locator("textarea")).toBeEditable();
		await expect(page.locator("textarea")).toHaveValue(text);
	});
}
