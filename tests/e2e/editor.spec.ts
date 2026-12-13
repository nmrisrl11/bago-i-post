import { sampleProfile } from "../../src/rules/profile";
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
	await expect(page.getByRole("banner").getByText(/Rules file/)).toBeVisible();
	await expect(page.getByText("Sample rules", { exact: true })).toBeVisible();
});

test("switches modes with the keyboard and selects a matched term", async ({ page }) => {
	await page.goto("/");
	const draft = page.getByRole("textbox", { name: "Your draft" });
	await draft.fill("A promo today");
	await page.getByRole("tab", { name: "Post" }).press("ArrowRight");
	const comment = page.getByRole("tab", { name: "Comment" });
	await expect(comment).toBeFocused();
	await expect(comment).toHaveAttribute("aria-selected", "true");
	await expect(draft).toHaveValue("A promo today");
	await page.getByRole("button", { name: "Check draft" }).click();
	await page.getByRole("button", { name: "promo" }).click();
	await expect(draft).toBeFocused();
	expect(
		await draft.evaluate((el: HTMLTextAreaElement) =>
			el.value.slice(el.selectionStart, el.selectionEnd),
		),
	).toBe("promo");
	await draft.fill("A photo today");
	await expect(page.getByText("Draft or rules changed. Check the draft again.")).toBeVisible();
});

test("footer dialogs return keyboard focus to their triggers", async ({ page }) => {
	await page.goto("/");
	for (const name of ["Privacy", "How it works"]) {
		const trigger = page.getByRole("contentinfo").getByRole("button", { name });
		await trigger.press("Enter");
		await expect(page.getByRole("dialog")).toBeVisible();
		await page.keyboard.press("Escape");
		await expect(page.getByRole("dialog")).toHaveCount(0);
		await expect(trigger).toBeFocused();
	}
});

test("loads a local profile and keeps the current draft", async ({ page }) => {
	await page.goto("/");
	const draft = page.getByRole("textbox", { name: "Your draft" });
	await draft.fill("A photo today");
	await page.getByPlaceholder("Find a hashtag").fill("ask");
	await page.getByRole("button", { name: "Check draft" }).click();
	const profile = {
		...sampleProfile,
		name: "Photo club",
		hashtags: { ...sampleProfile.hashtags, official: ["#photo"] },
	};
	const chooser = page.waitForEvent("filechooser");
	await page.getByRole("button", { name: "Load rules" }).click();
	await (
		await chooser
	).setFiles({
		name: "photos.json",
		mimeType: "application/json",
		buffer: Buffer.from(JSON.stringify(profile)),
	});
	await expect(page.getByRole("banner").getByText("Photo club", { exact: true })).toBeVisible();
	await expect(page.getByRole("button", { name: "#photo" })).toBeVisible();
	await expect(draft).toHaveValue("A photo today");
	await expect(page.getByText("Draft or rules changed. Check the draft again.")).toBeVisible();
});
