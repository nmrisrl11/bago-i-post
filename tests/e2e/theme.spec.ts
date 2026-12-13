import { app, manifest } from "../../src/data/content";
import { expect, test } from "@playwright/test";

test("follows the system theme and keeps the draft when switching", async ({ page }) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.goto("/");
	const icon = page.locator("#tab-icon");
	await expect(icon).toHaveAttribute("href", app.favicon.light);
	const theme = page.getByRole("combobox", { name: "Theme" });
	const root = page.locator("html");
	const draft = page.getByRole("textbox", { name: "Your draft" });
	await expect(theme).toHaveText("System");
	await expect(root).toHaveCSS("background-color", "rgb(250, 250, 250)");
	await expect(draft).toHaveCSS("background-color", "rgb(255, 255, 255)");
	const lightSelection = await draft.evaluate(
		(element) => getComputedStyle(element, "::selection").backgroundColor,
	);
	expect(lightSelection).toBe("rgb(212, 212, 212)");

	await draft.fill("Any tips for organizing photos?");
	await page.emulateMedia({ colorScheme: "dark" });
	await expect(icon).toHaveAttribute("href", app.favicon.dark);
	await expect(root).toHaveCSS("background-color", "rgb(10, 10, 10)");
	await expect(draft).toHaveCSS("background-color", "rgb(23, 23, 23)");
	const darkSelection = await draft.evaluate(
		(element) => getComputedStyle(element, "::selection").backgroundColor,
	);
	expect(darkSelection).toBe("rgb(82, 82, 82)");

	await theme.click();
	await page.getByRole("option", { name: "Light" }).click();
	await expect(page.locator("#tab-icon")).toHaveAttribute("href", app.favicon.light);
	await expect(root).toHaveCSS("background-color", "rgb(250, 250, 250)");
	await theme.click();
	await page.getByRole("option", { name: "Dark" }).click();
	await expect(page.locator("#tab-icon")).toHaveAttribute("href", app.favicon.dark);
	await page.emulateMedia({ colorScheme: "light" });
	await expect(icon).toHaveAttribute("href", app.favicon.dark);
	await expect(root).toHaveCSS("background-color", "rgb(10, 10, 10)");
	await theme.click();
	await page.getByRole("option", { name: "System" }).click();
	await expect(page.locator("#tab-icon")).toHaveAttribute("href", app.favicon.light);
	await expect(root).toHaveCSS("background-color", "rgb(250, 250, 250)");
	await expect(draft).toHaveValue("Any tips for organizing photos?");
});

test("styles page and draft scrollbars for fine pointers", async ({ page, isMobile }) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.goto("/");
	const root = page.locator("html");
	const draft = page.getByRole("textbox", { name: "Your draft" });
	await expect(root).toHaveCSS("scrollbar-gutter", isMobile ? "auto" : "stable");

	const scrollbar = await draft.evaluate((element) => {
		const track = getComputedStyle(element, "::-webkit-scrollbar");
		const thumb = getComputedStyle(element, "::-webkit-scrollbar-thumb");
		return { width: track.width, color: thumb.backgroundColor, radius: thumb.borderTopLeftRadius };
	});
	if (isMobile) {
		expect(scrollbar.width).toBe("auto");
		return;
	}

	expect(scrollbar).toEqual({ width: "12px", color: "rgb(133, 133, 133)", radius: "9999px" });
	await page.emulateMedia({ colorScheme: "dark" });
	expect(
		await draft.evaluate(
			(element) => getComputedStyle(element, "::-webkit-scrollbar-thumb").backgroundColor,
		),
	).toBe("rgb(145, 145, 145)");
	await page.emulateMedia({ forcedColors: "active" });
	await expect(root).toHaveCSS("scrollbar-gutter", "auto");
});

test("applies a saved theme before the editor JavaScript runs", async ({ page }) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.goto("/");
	await page.getByRole("combobox", { name: "Theme" }).click();
	await page.getByRole("option", { name: "Dark" }).click();
	await expect(page.locator("#tab-icon")).toHaveAttribute("href", app.favicon.dark);

	await page.route("**/assets/*.js", (route) => route.abort());
	await page.reload();
	await expect(page.locator("#load-error")).toBeVisible();
	await expect(page.locator("#draft")).toHaveCount(0);
	await expect(page.locator("#tab-icon")).toHaveAttribute("href", app.favicon.dark);
	await expect(page.locator("html")).toHaveCSS("background-color", "rgb(10, 10, 10)");

	await page.unroute("**/assets/*.js");
	await page.reload();
	await expect(page.getByRole("combobox", { name: "Theme" })).toHaveText("Dark");
});

test("keeps the header on one row and returns focus after dismissing Theme", async ({ page }) => {
	await page.goto("/");
	const theme = page.getByRole("combobox", { name: "Theme" });
	for (const width of [320, 360, 390, 768, 1440]) {
		await page.setViewportSize({ width, height: 800 });
		const header = page.getByRole("banner");
		expect(
			await header.evaluate((el) => el.scrollWidth <= el.clientWidth && el.clientHeight <= 70),
		).toBe(true);
	}
	await page.setViewportSize({ width: 320, height: 640 });
	await theme.press("Enter");
	await expect(page.getByRole("option", { name: "System" })).toHaveAttribute(
		"aria-selected",
		"true",
	);
	await page.keyboard.press("ArrowDown");
	const light = page.getByRole("option", { name: "Light" });
	await expect(light).toBeFocused();
	await expect(light).toHaveCSS("outline-style", "none");
	await page.keyboard.press("Escape");
	await expect(theme).toBeFocused();
	await expect(theme).toHaveText("System");
});

test("loads the porcelain artwork and exposes the flat mark in About", async ({ page }) => {
	await page.goto("/");
	await expect(page.locator("header img")).toHaveJSProperty("naturalWidth", 160);
	const icons = manifest.icons.map(({ src, sizes }) => ({
		url: "/" + src,
		size: Number(sizes.split("x")[0]),
	}));
	icons.push(
		{ url: "/apple-touch-icon.png", size: 180 },
		{ url: app.favicon.light, size: 64 },
		{ url: app.favicon.dark, size: 64 },
	);
	for (const { url, size } of icons) {
		const dimensions = await page.evaluate(async (src) => {
			const img = new Image();
			img.src = src;
			await img.decode();
			return [img.naturalWidth, img.naturalHeight];
		}, url);
		expect(dimensions).toEqual([size, size]);
	}
	await page.getByRole("button", { name: "About" }).click();
	await expect(page.getByRole("dialog").locator("svg [data-part=check]")).toHaveAttribute(
		"pathLength",
		"1",
	);
});
