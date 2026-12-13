import { expect, test } from "@playwright/test";
import { locales, paths } from "../../src/data/content";

for (const language of ["en", "fil"] as const) {
	test(
		language + " reserves extra portrait clearance only on iOS Home Screen",
		async ({ page }) => {
			await page.setViewportSize({ width: 320, height: 568 });
			await page.goto(paths[language]);
			const header = page.getByRole("banner");
			await expect(header).toBeVisible();
			expect((await header.boundingBox())?.y).toBe(0);

			await page.addInitScript(() =>
				Object.defineProperty(navigator, "standalone", { value: true }),
			);
			await page.goto("about:blank");
			await page.goto(paths[language]);
			await expect(page.locator("html")).toHaveAttribute("data-ios-standalone", "");
			await expect(header).toBeVisible();
			await expect.poll(async () => (await header.boundingBox())?.y).toBe(28);
			await page.getByRole("button", { name: locales[language].qr.open }).click();
			const dialog = page.getByRole("dialog");
			await expect(dialog).toBeVisible();
			await expect.poll(async () => (await dialog.boundingBox())?.y).toBe(36);
			await page.keyboard.press("Escape");
			await expect(dialog).toBeHidden();
			await page.setViewportSize({ width: 932, height: 430 });
			await expect.poll(async () => (await header.boundingBox())?.y).toBe(0);
		},
	);
}
