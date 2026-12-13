import { expect, test } from "@playwright/test";

for (const failure of ["denied", "unavailable"]) {
	test("supports manual copy when clipboard access is " + failure, async ({ page, isMobile }) => {
		await page.addInitScript((reason) => {
			Object.defineProperty(navigator, "clipboard", {
				value:
					reason === "denied"
						? { writeText: () => Promise.reject(new DOMException("Blocked", "NotAllowedError")) }
						: undefined,
			});
		}, failure);
		if (isMobile) await page.setViewportSize({ width: 320, height: 568 });
		await page.goto("/");
		const draft = page.locator("#draft");
		const text = "  Photo tips 📷\n\n" + "Outdoor lighting  ".repeat(50) + "\n#ask  ";
		await draft.fill(text);
		const copy = page.getByRole("button", { name: "Copy draft" });
		await copy.click();
		const dialog = page.getByRole("dialog", { name: "Copy manually" });
		await expect(dialog).toBeVisible();
		await expect(dialog.getByText(isMobile ? /Touch and hold/ : /Ctrl\+C/)).toBeVisible();
		const field = dialog.getByRole("textbox", { name: "Draft to copy" });
		await expect(field).toBeFocused();
		await expect(field).toHaveValue(text);
		await expect(field).toHaveJSProperty("readOnly", true);
		const range = () =>
			field.evaluate((el: HTMLTextAreaElement) => [el.selectionStart, el.selectionEnd]);
		expect(await range()).toEqual([0, text.length]);
		await field.press("ArrowLeft");
		await dialog.getByRole("button", { name: "Select all" }).click();
		expect(await range()).toEqual([0, text.length]);
		await expect(field).toBeFocused();
		expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
		if (failure === "denied") await page.keyboard.press("Escape");
		else await dialog.getByRole("button", { name: "Back to draft" }).click();
		await expect(copy).toBeFocused();
		await expect(draft).toHaveValue(text);
		await expect(page.getByRole("button", { name: "Copied", exact: true })).toHaveCount(0);
	});
}

test("keeps the actions steady through success and clears feedback on edit", async ({ page }) => {
	await page.addInitScript(() =>
		Object.defineProperty(navigator, "clipboard", { value: { writeText: async () => {} } }),
	);
	await page.goto("/");
	const draft = page.locator("#draft");
	await draft.fill("Photo tips #ask");
	const copy = page.getByRole("button", { name: "Copy draft" });
	const check = page.getByRole("button", { name: "Check draft" });
	await copy.scrollIntoViewIfNeeded();
	const box = await check.boundingBox();
	await copy.click();
	await expect(page.getByRole("button", { name: "Copied", exact: true })).toBeVisible();
	expect(await check.boundingBox()).toEqual(box);
	await draft.fill("Different draft");
	await expect(copy).toBeVisible();
	await copy.click();
	await expect(page.getByRole("button", { name: "Copied", exact: true })).toBeVisible();
	await expect(copy).toBeVisible();
});

test("ignores a late denial after a draft change", async ({ page }) => {
	await page.addInitScript(() => {
		Object.defineProperty(navigator, "clipboard", {
			value: {
				writeText: () =>
					new Promise((_, reject) =>
						window.addEventListener("deny-copy", () => reject(new Error()), { once: true }),
					),
			},
		});
	});
	await page.goto("/");
	const draft = page.locator("#draft");
	await draft.fill("First draft");
	await page.getByRole("button", { name: "Copy draft" }).click();
	await expect(page.getByRole("button", { name: /Copying/ })).toBeVisible();
	await draft.fill("Second draft");
	await page.evaluate(() => window.dispatchEvent(new Event("deny-copy")));
	await expect(page.getByRole("button", { name: "Copy draft" })).toBeVisible();
	await expect(page.getByRole("dialog")).toHaveCount(0);
	await expect(draft).toBeFocused();
});
