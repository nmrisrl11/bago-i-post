import { test, expect } from "@playwright/test";
test("suggests existing topics, appends a template and locates multiline findings", async ({
	page,
}) => {
	await page.goto("/");
	const draft = page.locator("#draft");
	const text = "Paano gamitin ang Excel?\nhttps://example.org";
	await draft.fill(text);
	const suggested = page.getByRole("group", { name: "Suggested" });
	await expect(suggested.getByRole("button", { name: "#excel" })).toBeVisible();
	const templates = page.getByRole("button", { name: "Templates", exact: true });
	const field = await draft.locator("..").boundingBox();
	const trigger = await templates.boundingBox();
	expect(field!.y + field!.height - trigger!.y - trigger!.height).toBeGreaterThanOrEqual(8);
	await templates.click();
	await page.getByRole("button", { name: /Ask for help/ }).click();
	await expect(draft).toHaveValue(text + "\n\nMy question\n\nWhat I’ve tried\n\nWhere I’m stuck");
	await expect(page.getByText("Line 2", { exact: true })).toBeVisible();
	await page.getByRole("button", { name: "Undo" }).click();
	await expect(draft).toHaveValue(text);
	await suggested.getByRole("button", { name: "#excel" }).click();
	await expect(draft).toHaveValue(text + " #excel");
	await page.getByRole("tab", { name: "Comment" }).click();
	await expect(page.getByRole("button", { name: "Templates", exact: true })).toHaveCount(0);
});
