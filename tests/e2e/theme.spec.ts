import { expect, test } from "@playwright/test";

test("follows the system theme and keeps the draft when switching", async ({ page }) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.goto("/");
	const theme = page.getByRole("combobox", { name: "Theme" });
	const root = page.locator("html");
	const draft = page.getByRole("textbox", { name: "Your draft" });
	await expect(theme).toHaveText("System");
	await expect(root).toHaveCSS("background-color", "rgb(250, 250, 250)");
	await expect(draft).toHaveCSS("background-color", "rgb(255, 255, 255)");
	const lightSelection = await draft.evaluate(
		(element) => getComputedStyle(element, "::selection").backgroundColor,
	);
	expect(lightSelection).toBe("rgb(189, 232, 220)");

	await draft.fill("Any tips for organizing photos?");
	await page.emulateMedia({ colorScheme: "dark" });
	await expect(root).toHaveCSS("background-color", "rgb(10, 10, 10)");
	await expect(draft).toHaveCSS("background-color", "rgb(23, 23, 23)");
	const darkSelection = await draft.evaluate(
		(element) => getComputedStyle(element, "::selection").backgroundColor,
	);
	expect(darkSelection).toBe("rgb(164, 229, 212)");

	await theme.click();
	await page.getByRole("option", { name: "Light" }).click();
	await expect(root).toHaveCSS("background-color", "rgb(250, 250, 250)");
	await theme.click();
	await page.getByRole("option", { name: "Dark" }).click();
	await page.emulateMedia({ colorScheme: "light" });
	await expect(root).toHaveCSS("background-color", "rgb(10, 10, 10)");
	await theme.click();
	await page.getByRole("option", { name: "System" }).click();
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

	await page.route("**/assets/*.js", (route) => route.abort());
	await page.reload();
	await expect(page.locator("#root")).toBeEmpty();
	await expect(page.locator("html")).toHaveCSS("background-color", "rgb(10, 10, 10)");

	await page.unroute("**/assets/*.js");
	await page.reload();
	await expect(page.getByRole("combobox", { name: "Theme" })).toHaveText("Dark");
});
