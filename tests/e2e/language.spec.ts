import { test, expect } from "@playwright/test";
import { app, pageMeta, paths } from "../../src/data/content";

test("changes language in place and keeps review, selection targets and undo", async ({ page }) => {
	await page.goto("/");
	const draft = page.locator("#draft");
	const text = "Kumusta 👋🏽 https://example.com";
	await draft.fill(text);
	await page.getByRole("button", { name: "Check draft" }).click();
	await page.getByRole("combobox", { name: "Language" }).click();
	await page.getByRole("option", { name: "Filipino" }).click();
	await expect(page).toHaveURL(/\/fil\/$/);
	await expect(page.locator("html")).toHaveAttribute("lang", "fil");
	await expect(page).toHaveTitle(pageMeta("fil").title);
	await expect(draft).toHaveValue(text);
	await expect(page.getByText("Bawal ang mga link.")).toBeVisible();
	await page.getByRole("button", { name: /Alisin ang link/ }).click();
	await page.goBack();
	await expect(page.getByRole("button", { name: "Undo" })).toBeVisible();
	await page.getByRole("button", { name: "Undo" }).click();
	await expect(draft).toHaveValue(text);
	await page.goForward();
	await expect(draft).toHaveValue(text);
	await page.reload();
	await expect(page.getByRole("combobox", { name: "Wika" })).toBeVisible();
	await expect(draft).toHaveValue("");
	await page.getByRole("button", { name: "Paano gamitin" }).click();
	await expect(page.getByRole("dialog")).toContainText("El PatronHUB");
	await page.keyboard.press("Escape");
	await page.getByRole("combobox", { name: "Wika" }).click();
	await page.getByRole("option", { name: "English" }).click();
	await expect(page.locator("html")).toHaveAttribute("lang", "en");
	await draft.fill("a");
	await expect(draft).toHaveAccessibleDescription("1 character");
});
test("keeps the character count below wrapped text at narrow widths", async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 568 });
	await page.goto("/fil/");
	const draft = page.getByRole("textbox", { name: "Draft mo", exact: true });
	await draft.fill("👩🏽‍💻 e\u0301\n🇵🇭");
	await expect(draft).toHaveAccessibleDescription("5 karakter");
	await draft.fill("Mabuhay ".repeat(100));
	await expect(page.locator("#draft-count")).toHaveText("800 karakter");
	expect(
		await draft.evaluate(
			(el) =>
				el.getBoundingClientRect().bottom <=
				document.querySelector("#draft-count")!.getBoundingClientRect().top,
		),
	).toBe(true);
	expect(await page.locator("header").evaluate((el) => el.clientHeight <= 70)).toBe(true);
	expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
	await page.getByRole("button", { name: "Mga patakaran" }).click();
	await expect(page.getByRole("dialog")).toContainText("Mga patakaran ng El PatronHUB sa post");
});
test("serves localized metadata and real share artwork without client rendering", async ({
	page,
	request,
}) => {
	const sitemap = await (await request.get("/sitemap.xml")).text();
	for (const language of ["en", "fil"] as const) {
		const url = new URL(paths[language], app.origin).href;
		const html = await (await request.get(paths[language])).text();
		expect(html).not.toContain("__VITE_ASSET__");
		expect(html).toContain('<html lang="' + language + '">');
		expect(html).toContain("<title>" + pageMeta(language).title + "</title>");
		expect(html).toContain('rel="canonical" href="' + url + '"');
		expect(html).toContain(
			'property="og:image" content="' + new URL(app.socialImage, app.origin).href + '"',
		);
		expect(html).toContain('hreflang="fil"');
		expect(
			JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)![1]),
		).toMatchObject({ url, inLanguage: language });
		expect(sitemap).toContain("<loc>" + url + "</loc>");
	}
	expect(await (await request.get("/robots.txt")).text()).toContain(app.origin + "sitemap.xml");
	expect(await (await request.get("/llms.txt")).text()).toContain(app.origin + "fil/");
	await page.goto("/");
	expect(
		await page.evaluate(async (src) => {
			const image = new Image();
			image.src = src;
			await image.decode();
			return [image.naturalWidth, image.naturalHeight];
		}, app.socialImage),
	).toEqual([1200, 630]);
});
