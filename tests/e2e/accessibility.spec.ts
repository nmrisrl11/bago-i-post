import { expect, test } from "@playwright/test";
import { locales, paths } from "../../src/data/content";

for (const language of ["en", "fil"] as const) {
	const copy = locales[language];

	test(`${language} QR settings reflow and show keyboard focus at double text size`, async ({
		page,
	}) => {
		await page.setViewportSize({ width: 320, height: 568 });
		await page.goto(paths[language]);
		await page.addStyleTag({ content: "html {font-size:200% !important}" });
		const trigger = page.getByRole("button", { name: copy.qr.open, exact: true });
		await trigger.press("Enter");
		const dialog = page.getByRole("dialog");
		const tab = dialog.getByRole("tab").first();
		await tab.focus();
		for (const name of [copy.qr.content, copy.qr.style, copy.qr.logoTab]) {
			const current = dialog.getByRole("tab", { name, exact: true });
			await expect(current).toBeFocused();
			await page.keyboard.press("Tab");
			const panel = dialog.getByRole("tabpanel");
			await expect(panel).toBeFocused();
			await expect(panel).toHaveCSS("outline-style", "solid");
			await expect(panel).toBeInViewport();
			for (const area of [dialog, dialog.getByRole("tablist"), panel]) {
				expect(await area.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
			}
			await expect(panel.locator("input:not([id]), textarea:not([id])")).toHaveCount(0);
			await page.keyboard.press("Shift+Tab");
			await page.keyboard.press("ArrowRight");
		}
		await page.keyboard.press("Escape");
		await expect(trigger).toBeFocused();
	});
	test(`${language} reflows at double text size and respects reduced motion`, async ({
		page,
		isMobile,
	}) => {
		await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
		await page.goto(paths[language]);
		await page.addStyleTag({ content: "html {font-size: 200% !important}" });
		await page.locator("#draft").fill("Mga  larawan 📷\n".repeat(100));
		await page.getByRole("button", { name: copy.checkDraft, exact: true }).click();
		await page.evaluate(() => document.fonts.ready);
		for (const width of isMobile ? [320, 390] : [640, 1024, 1280]) {
			await page.setViewportSize({ width, height: 800 });
			const overflow = () =>
				page.evaluate(() =>
					[
						document.documentElement,
						...document.querySelectorAll<HTMLElement>(
							'[role="dialog"], [role="tabpanel"], [role="tablist"]',
						),
					]
						.filter((el) => el.clientWidth && el.scrollWidth > el.clientWidth + 1)
						.map((el) => el.getAttribute("role") ?? el.tagName),
				);
			expect(await overflow()).toEqual([]);
			for (const name of [copy.help.privacy, copy.viewRules, copy.normalize, copy.preview]) {
				const trigger = page.getByRole("button", { name, exact: true });
				await trigger.click();
				const dialog = page.getByRole("dialog");
				await expect(dialog).toBeVisible();
				await expect(dialog).toHaveCSS("animation-name", "none");
				await expect(page.locator('[data-slot="dialog-overlay"]')).toHaveCSS(
					"animation-name",
					"none",
				);
				expect(await overflow()).toEqual([]);
				if (name === copy.viewRules) {
					for (const tab of await dialog.getByRole("tab").all()) {
						await tab.click();
						await expect(tab).toHaveAttribute("aria-selected", "true");
						await expect(tab.locator("span")).toHaveCSS(
							"color",
							await tab.evaluate((el) => getComputedStyle(el).color),
						);
					}
				}
				await page.keyboard.press("Escape");
				await expect(trigger).toBeFocused();
			}
		}
	});
	test(`${language} announces stale results once and preserves ordinary link ranges`, async ({
		page,
	}) => {
		await page.goto(paths[language]);
		const draft = page.locator("#draft");
		const check = page.getByRole("button", { name: copy.checkDraft, exact: true });
		const stale = page.getByRole("region", { name: copy.review }).locator('[aria-live="polite"]');
		const original = "📚 example.org\n  example.com  #ask";
		await draft.fill(original);
		await check.click();
		const address = "example.com";
		await page.getByRole("button", { name: address, exact: true }).click();
		expect(
			await draft.evaluate((el: HTMLTextAreaElement) =>
				el.value.slice(el.selectionStart, el.selectionEnd),
			),
		).toBe(address);
		await page
			.getByRole("button", { name: copy.removeLink.replace("{{url}}", address), exact: true })
			.click();
		await expect(draft).toHaveValue(original.replace(address, ""));
		await page.getByRole("button", { name: copy.undo, exact: true }).click();
		await expect(draft).toHaveValue(original);
		await draft.press("End");
		await draft.press("Space");
		await expect(stale).toHaveText(copy.staleResult);
		const notice = await stale.evaluateHandle((el) => el.firstChild);
		await draft.pressSequentially("test");
		expect(await stale.evaluate((el, node) => el.firstChild === node, notice)).toBe(true);
		await check.click();
		await expect(stale).toBeEmpty();
		await page.getByRole("tab", { name: copy.comment, exact: true }).click();
		await expect(stale).toHaveText(copy.staleResult);
		await check.click();
		await expect(
			page.getByRole("list", { name: copy.links, exact: true }).getByRole("listitem"),
		).toHaveCount(2);
	});
}
