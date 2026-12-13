import { expect, test } from "@playwright/test";

test("checks, revises, and copies a draft with an official hashtag", async ({ context, page }) => {
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	await page.goto("/");
	const draft = page.getByRole("textbox", { name: "Your draft" });
	await draft.fill("Any tips for organizing photos?");
	await page.getByRole("button", { name: "Check draft" }).click();
	await expect(page.getByText("Add an official hashtag that fits your post.")).toBeVisible();
	await page.getByRole("button", { name: "#ask" }).click();
	await expect(draft).toHaveValue("Any tips for organizing photos? #ask");
	await page.getByRole("button", { name: "Check draft" }).click();
	await expect(page.getByRole("status")).toHaveText("No issues found in the published checks.");
	await page.getByRole("button", { name: "Copy draft" }).click();
	await expect(page.getByRole("status")).toHaveText("Draft copied.");
	expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
		"Any tips for organizing photos? #ask",
	);
	await page.getByRole("tab", { name: "Comment" }).click();
	await expect(page.getByLabel("Official hashtags")).toHaveCount(0);
	await expect(draft).toHaveValue("Any tips for organizing photos? #ask");
});

test("keeps the active profile when a rules import fails", async ({ page }) => {
	await page.goto("/");
	await page.getByLabel("Rules file").setInputFiles({
		name: "broken.json",
		mimeType: "application/json",
		buffer: Buffer.from("{}"),
	});
	await expect(page.getByRole("status")).toContainText("Rules file");
	await expect(page.getByText("Sample rules", { exact: true })).toBeVisible();
});
