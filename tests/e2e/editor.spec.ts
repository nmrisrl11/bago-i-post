import { app } from "../../src/data/content";
import { ephProfile } from "../../src/lib/rules/eph";
const term = ephProfile.keywords.find(
	(rule) => rule.match === "whole-term" && rule.text.length > 5,
)!.text;
import { expect, test } from "@playwright/test";

test("checks, revises, and copies a draft with an official hashtag", async ({ context, page }) => {
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	await page.goto("/");
	const draft = page.getByRole("textbox", { name: "Your draft" });
	await draft.fill("Any tips for organizing photos?");
	await page.getByRole("button", { name: "Check draft" }).click();
	await expect(page.getByText("Add an official hashtag that fits your post.")).toBeVisible();
	await page.getByRole("button", { name: "#ask", exact: true }).click();
	await expect(draft).toHaveValue("Any tips for organizing photos? #ask");
	await page.getByRole("button", { name: "Check draft" }).click();
	await expect(page.getByRole("status")).toHaveText("No issues found in the published checks.");
	await page.getByRole("button", { name: "Copy draft" }).click();
	await expect(page.getByRole("button", { name: "Copied", exact: true })).toBeVisible();
	await expect(page.getByRole("status")).toHaveText("No issues found in the published checks.");
	expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
		"Any tips for organizing photos? #ask",
	);
	await page.getByRole("tab", { name: "Comment" }).click();
	await expect(page.getByLabel("Official hashtags")).toHaveCount(0);
	await expect(draft).toHaveValue("Any tips for organizing photos? #ask");
});

test("opens with El PatronHUB checks and no setup", async ({ page }) => {
	await page.goto("/");
	await expect(page.getByRole("banner").getByText("El PatronHUB")).toHaveCount(0);
	const guide = page.getByRole("link", { name: /official El PatronHUB posts/ });
	await expect(guide).toHaveAttribute(
		"href",
		"https://www.facebook.com/groups/831630898682730/learning_content",
	);
	await expect(guide).toHaveAttribute("target", "_blank");
	await expect(page.locator("input[type=file]")).toHaveCount(0);
	await expect(page.getByText(/Rules can change/)).toBeVisible();
	await page.getByRole("button", { name: "View rules" }).click();
	await expect(page.getByRole("tab", { name: "Keywords 52" })).toBeVisible();
	await expect(page.getByRole("tab", { name: "Hashtags 70" })).toBeVisible();
});

test("switches modes with the keyboard and selects a matched term", async ({ page }) => {
	await page.goto("/");
	const draft = page.getByRole("textbox", { name: "Your draft" });
	await draft.fill("A " + term + " today");
	await page.getByRole("tab", { name: "Post" }).press("ArrowRight");
	const comment = page.getByRole("tab", { name: "Comment" });
	await expect(comment).toBeFocused();
	await expect(comment).toHaveAttribute("aria-selected", "true");
	await expect(draft).toHaveValue("A " + term + " today");
	await page.getByRole("button", { name: "Check draft" }).click();
	await page.getByRole("button", { name: term }).click();
	await expect(draft).toBeFocused();
	expect(
		await draft.evaluate((el: HTMLTextAreaElement) =>
			el.value.slice(el.selectionStart, el.selectionEnd),
		),
	).toBe(term);
	await draft.fill("A photo today");
	await expect(page.getByText("Check again after changing your draft or mode.")).toBeVisible();
});

test("footer dialogs return keyboard focus to their triggers", async ({ page }) => {
	await page.goto("/");
	for (const name of ["About", "Privacy", "How it works"]) {
		const trigger = page.getByRole("contentinfo").getByRole("button", { name });
		await trigger.press("Enter");
		await expect(page.getByRole("dialog")).toBeVisible();
		await page.keyboard.press("Escape");
		await expect(page.getByRole("dialog")).toHaveCount(0);
		await expect(trigger).toBeFocused();
	}
});

test("keeps EPH checks after reload and clears draft text", async ({ page }) => {
	await page.goto("/");
	await page.locator("#draft").fill("Test draft");
	await page.reload();
	await expect(page.locator("#draft")).toHaveValue("");
	await page.locator("#draft").fill("example.org #ask");
	await page.getByRole("button", { name: "Check draft" }).click();
	await expect(page.getByText(/Links are not allowed/)).toBeVisible();
	await expect(page.getByText(/Rules can change/)).toBeVisible();
});

test("reviews a paste and removes only the selected link", async ({ page, context }) => {
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	await page.goto("/");
	const text = "📌 " + term + " example.org example.net #ask";
	await page.evaluate((value) => navigator.clipboard.writeText(value), text);
	await page.locator("#draft").press("Control+v");
	await expect(page.getByRole("status")).toHaveText("3 items to review.");
	await page.getByRole("button", { name: "Remove link" }).last().click();
	await expect(page.locator("#draft")).toHaveValue(text.replace("example.net", ""));
	await expect(page.getByRole("status")).toHaveText("2 items to review.");
	await page.getByRole("button", { name: "Undo" }).click();
	await expect(page.locator("#draft")).toHaveValue(text);
});
test("previews, normalizes, clears and restores the draft", async ({ page }) => {
	await page.goto("/");
	const draft = page.locator("#draft");
	const text = "  Hi    there\n\n\n#ask #ASK ";
	await draft.fill(text);
	await page.getByRole("button", { name: "Preview" }).click();
	expect(await page.getByRole("dialog").locator("p").last().textContent()).toBe(text);
	await page.keyboard.press("Escape");
	await page.getByRole("button", { name: "Normalize" }).click();
	await expect(draft).toHaveValue(text);
	const dialog = page.getByRole("dialog");
	await expect(dialog.getByText(/Remove 1 repeated hashtag/)).toBeVisible();
	const panel = dialog.getByRole("tabpanel");
	expect(await panel.textContent()).toBe("Hi there\n\n#ask");
	await dialog.getByRole("tab", { name: "Original" }).click();
	expect(await panel.textContent()).toBe(text);
	await dialog.getByRole("tab", { name: "Cleaned up" }).press("Enter");
	await page.getByRole("button", { name: "Apply changes" }).click();
	await expect(draft).toHaveValue("Hi there\n\n#ask");
	await page.getByRole("button", { name: "Undo" }).click();
	await expect(draft).toHaveValue(text);
	await page.getByRole("button", { name: "Normalize" }).click();
	await page.getByRole("button", { name: "Apply changes" }).click();
	await page.getByRole("button", { name: "Clear", exact: true }).click();
	await expect(draft).toHaveValue("");
	await page.getByRole("button", { name: "Undo" }).click();
	await expect(draft).toHaveValue("Hi there\n\n#ask");
});
test("browses rules and reserves space for an official tag", async ({ page }) => {
	await page.goto("/");
	await page.getByRole("button", { name: "View rules" }).click();
	await page.getByLabel("Search rules").fill(term);
	await expect(page.getByRole("dialog").getByText(term, { exact: true })).toBeVisible();
	await page.keyboard.press("Escape");
	await page.locator("#draft").fill("Hello #one");
	const search = page.getByPlaceholder("Find a hashtag");
	await search.fill("two");
	await page.getByRole("button", { name: "Add #two" }).click();
	await search.fill("three");
	await expect(page.getByRole("button", { name: "Add #three" })).toBeDisabled();
	await search.fill("");
	await page.getByRole("button", { name: "#ask", exact: true }).click();
	await expect(page.getByRole("button", { name: "#share", exact: true })).toBeDisabled();
	await expect(page.locator("#draft")).toHaveValue("Hello #one #two #ask");
});

test("uses one scrollable rules list and a clear backdrop in both themes", async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 568 });
	await page.goto("/");
	const picker = page.getByRole("region", { name: "Hashtag choices" });
	await expect(picker).toBeVisible();
	expect(await picker.evaluate((node) => node.scrollHeight > node.clientHeight)).toBe(true);
	for (const colorScheme of ["light", "dark"] as const) {
		await page.emulateMedia({ colorScheme });
		await page.getByRole("button", { name: "View rules" }).click();
		const dialog = page.getByRole("dialog");
		const overlay = page.locator('[data-slot="dialog-overlay"]');
		await expect(overlay).toHaveCSS("backdrop-filter", "none");
		await expect(overlay).toHaveCSS(
			"background-color",
			colorScheme === "light" ? "rgba(0, 0, 0, 0.26)" : "rgba(0, 0, 0, 0.54)",
		);
		await dialog.getByRole("tab", { name: /Hashtags/ }).click();
		const tags = dialog.getByRole("region", { name: "Official hashtags" });
		await expect(tags.getByRole("listitem")).toHaveCount(70);
		expect(
			await dialog.evaluate(
				(d) => d.scrollHeight <= d.clientHeight && d.scrollWidth <= d.clientWidth,
			),
		).toBe(true);
		await tags.press("End");
		await expect.poll(() => tags.evaluate((d) => d.scrollTop)).toBeGreaterThan(0);
		await dialog.getByLabel("Search rules").fill("#ask");
		await expect(tags.getByText("#ask", { exact: true })).toBeVisible();
		await page.keyboard.press("Escape");
		await expect(dialog).toHaveCount(0);
	}
});

test("grows and shrinks the draft field without a resize handle", async ({ page }) => {
	await page.goto("/");
	const draft = page.getByRole("textbox", { name: "Your draft" });
	await expect(draft).toHaveCSS("resize", "none");
	await page.evaluate(() => document.fonts.ready);
	const height = () => draft.evaluate((el) => el.clientHeight);
	const initial = await height();
	await draft.fill("A line of text.\n".repeat(7));
	expect(await height()).toBeGreaterThan(initial);
	expect(await draft.evaluate((el) => el.scrollHeight <= el.clientHeight + 1)).toBe(true);
	const long = "fa".repeat(5040);
	await draft.fill(long);
	await expect(draft).toHaveValue(long);
	await expect(draft).toHaveAccessibleDescription("10,080 characters");
	expect(
		await draft.evaluate(
			(el) =>
				el.scrollHeight > el.clientHeight &&
				el.clientHeight <= 384 &&
				el.scrollWidth <= el.clientWidth,
		),
	).toBe(true);
	await draft.press("Control+Home");
	await draft.press("Control+End");
	await expect.poll(() => draft.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
	await draft.fill("Short draft");
	expect(await height()).toBe(initial);
});

test("orders keywords and both official hashtag lists alphabetically", async ({ page }) => {
	await page.goto("/");
	const { compare } = new Intl.Collator("en", { sensitivity: "base", ignorePunctuation: true });
	const choices = await page
		.getByRole("region", { name: "Hashtag choices" })
		.getByRole("button")
		.allTextContents();
	expect(choices).toHaveLength(70);
	expect(choices).toEqual(choices.toSorted(compare));
	await page.getByRole("button", { name: "View rules" }).click();
	const dialog = page.getByRole("dialog");
	const keywords = dialog
		.getByRole("region", { name: "Prohibited keywords" })
		.getByRole("listitem");
	await expect(keywords).toHaveCount(52);
	const words = await keywords.allTextContents();
	expect(words).toEqual(words.toSorted(compare));
	await dialog.getByRole("tab", { name: /Hashtags/ }).click();
	const tags = dialog.getByRole("region", { name: "Official hashtags" });
	expect(await tags.getByRole("listitem").allTextContents()).toEqual(choices);
});

test("groups repeated warnings and keeps each match selectable", async ({ page }) => {
	await page.goto("/");
	const draft = page.locator("#draft");
	const text = term + " and " + term + " example.org example.net #ask";
	await draft.fill(text);
	await page.getByRole("button", { name: "Check draft" }).click();
	const review = page.getByRole("region", { name: "Review" });
	await expect(review.getByText(/Select a term/)).toHaveCount(1);
	await expect(review.getByText("Links are not allowed.")).toHaveCount(1);
	const matches = review.getByRole("button", { name: term, exact: true });
	await expect(matches).toHaveCount(2);
	await matches.last().click();
	expect(await draft.evaluate((el: HTMLTextAreaElement) => el.selectionStart)).toBe(
		text.lastIndexOf(term),
	);
	await review.getByRole("button", { name: "Remove link example.org" }).click();
	await expect(draft).toHaveValue(text.replace("example.org", ""));
});

test("explains a related form and selects the complete occurrence", async ({ page }) => {
	await page.goto("/");
	const draft = page.locator("#draft");
	await draft.fill("📌 skills, KILLS! #ask");
	await page.getByRole("button", { name: "Check draft" }).click();
	await expect(page.getByRole("status")).toHaveText("1 item to review.");
	await page.getByRole("button", { name: /KILLS.*form of.*kill/ }).click();
	expect(
		await draft.evaluate((el: HTMLTextAreaElement) =>
			el.value.slice(el.selectionStart, el.selectionEnd),
		),
	).toBe("KILLS");
	await page.getByRole("button", { name: "View rules" }).click();
	await page.getByLabel("Search rules").fill("killed");
	await expect(page.getByRole("dialog").getByText("kill", { exact: true })).toBeVisible();
});

test("shares the product identity with the page and installation manifest", async ({ page }) => {
	await page.goto("/");
	await expect(page).toHaveTitle(app.title);
	await expect(page.locator('meta[name="description"]')).toHaveAttribute(
		"content",
		app.description,
	);
	await expect(page.locator('meta[name="keywords"]')).toHaveAttribute(
		"content",
		app.keywords.join(", "),
	);
	const response = await page.request.get("/site.webmanifest");
	expect(await response.json()).toMatchObject({ name: app.name, description: app.description });
});

test("previews comments and preserves repeated comment hashtags", async ({ page }) => {
	await page.goto("/");
	await page.getByRole("tab", { name: "Comment" }).click();
	const draft = page.locator("#draft");
	const original = "Here are my notes #ask #ASK";
	await draft.fill(original);
	await page.getByRole("button", { name: "Preview" }).click();
	const dialog = page.getByRole("dialog");
	await expect(dialog).toHaveAccessibleName("Comment preview");
	expect(await dialog.getByRole("article").locator("p").textContent()).toBe(original);
	await dialog.getByRole("button", { name: "Back to draft" }).click();
	await page.getByRole("button", { name: "Normalize" }).click();
	await expect(dialog.getByText(/Comment hashtags stay/)).toBeVisible();
	await expect(dialog.getByRole("button", { name: "Apply changes" })).toHaveCount(0);
	await page.keyboard.press("Escape");
	await expect(draft).toHaveValue(original);
});
test("long drafts wrap and stay editable after canceling cleanup", async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 568 });
	await page.goto("/");
	const text = "  " + "photo".repeat(150) + "\n#ask #ASK";
	const draft = page.locator("#draft");
	await draft.fill(text);
	for (const name of ["Preview", "Normalize"]) {
		const trigger = page.getByRole("button", { name, exact: true });
		await trigger.click();
		const dialog = page.getByRole("dialog");
		const surface = dialog.getByRole(name === "Preview" ? "region" : "tabpanel");
		await expect(surface).toBeVisible();
		expect(
			await surface.evaluate(
				(el) => el.scrollHeight > el.clientHeight && el.scrollWidth <= el.clientWidth,
			),
		).toBe(true);
		expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
		await dialog
			.getByRole("button", { name: name === "Preview" ? "Back to draft" : "Cancel" })
			.click();
		await expect(trigger).toBeFocused();
		await expect(draft).toHaveValue(text);
	}
});

test("bounds long reviews and jumps to a match near the end of the draft", async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 568 });
	await page.goto("/");
	const draft = page.locator("#draft");
	const links = Array.from({ length: 100 }, (_, i) => "https://example.com/story/" + i);
	const text = links.join("\n");
	await draft.fill(text);
	await draft.press("Control+Home");
	await page.getByRole("button", { name: "Check draft" }).click();
	const list = page.getByRole("list", { name: "Links" });
	expect(
		await list.evaluate(
			(el) =>
				el.scrollHeight > el.clientHeight &&
				el.clientHeight <= 256 &&
				el.scrollWidth <= el.clientWidth,
		),
	).toBe(true);
	await expect(list.getByRole("listitem")).toHaveCount(100);
	await list.getByRole("button", { name: links[99], exact: true }).click();
	await expect(draft).toBeFocused();
	await expect.poll(() => draft.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
	expect(
		await draft.evaluate((el) => {
			const field = el as HTMLTextAreaElement;
			return field.value.slice(field.selectionStart, field.selectionEnd);
		}),
	).toBe(links[99]);
	await expect(draft).toHaveValue(text);
	expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
