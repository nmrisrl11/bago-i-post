import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

test("creates a branded PNG locally and leaves the editor alone", async ({ page, context }) => {
	await page.goto("/");
	const draft = page.locator("#draft");
	await draft.fill("My private draft #ask");
	const trigger = page.getByRole("button", { name: "QR code" });
	await trigger.click();
	const dialog = page.getByRole("dialog");
	const payload = dialog.getByRole("textbox", { name: "Text or link", exact: true });
	await expect(payload).toHaveValue("");
	const requests: string[] = [];
	page.on("request", (r) => {
		if (/^https?:/.test(r.url())) requests.push(r.url());
	});
	await context.setOffline(true);
	await payload.fill("https://example.org/guide?topic=books");
	await dialog.getByLabel("Title above").fill("Book club");
	await dialog.getByLabel("Caption below").fill("Magbasa tayo");
	await dialog.getByRole("tab", { name: "Logo", exact: true }).click();
	await dialog.locator("input[type=file]").setInputFiles("public/apple-touch-icon.png");
	await dialog.getByRole("slider", { name: /Logo rounding/ }).press("End");
	await expect(dialog.getByRole("slider")).toHaveCount(2);
	const link = dialog.getByRole("link", { name: "Download PNG" });
	await expect(link).toHaveAttribute("href", /^blob:/);
	const download = page.waitForEvent("download");
	await link.click();
	const file = await download;
	const bytes = readFileSync(await file.path());
	expect(bytes.toString("ascii", 1, 4)).toBe("PNG");
	expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([512, 616]);
	expect(requests).toEqual([]);
	await dialog.getByRole("tab", { name: "Content" }).click();
	await payload.fill("x".repeat(1201));
	await expect(dialog.getByRole("status")).toContainText("1,200 bytes");
	await expect(link).toHaveCount(0);
	await page.keyboard.press("Escape");
	await expect(trigger).toBeFocused();
	await expect(draft).toHaveValue("My private draft #ask");
});
test("handles invalid logos, unreadable colors and Filipino labels at 320px", async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 568 });
	await page.goto("/fil/");
	await page.getByRole("button", { name: "QR code" }).click();
	const dialog = page.getByRole("dialog");
	await dialog.getByLabel("Teksto o link", { exact: true }).fill("Kumusta! 🇵🇭");
	await expect(dialog.getByRole("link")).toBeVisible();
	await dialog.getByRole("tab", { name: "Logo" }).click();
	await dialog
		.locator("input[type=file]")
		.setInputFiles({ name: "bad.png", mimeType: "image/png", buffer: Buffer.from("invalid") });
	await expect(dialog.getByRole("status")).toContainText("PNG");
	await dialog.getByRole("button", { name: "Alisin ang logo", exact: true }).click();
	await dialog.getByRole("tab", { name: "Estilo" }).click();
	await dialog.locator("input[type=color]").fill("#ffffff");
	await expect(dialog.getByRole("status")).toContainText("Hindi mabasa");
	await expect(dialog.getByRole("link")).toHaveCount(0);
	expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
});

test("keeps the header and last preview stable until the new export is ready", async ({ page }) => {
	await page.clock.install({ time: new Date(2026, 0, 1) });
	await page.setViewportSize({ width: 390, height: 720 });
	await page.goto("/");
	const header = page.getByRole("banner");
	await expect(header.getByRole("button").first()).toHaveAccessibleName("View rules");
	await header.getByRole("button", { name: "QR code" }).click();
	const dialog = page.getByRole("dialog");
	const heading = dialog.getByRole("heading", { name: "Create a QR code" });
	const payload = dialog.getByRole("textbox", { name: "Text or link" });
	await payload.fill("https://example.org/test");
	const download = dialog.getByRole("link", { name: "Download PNG" });
	await expect(download).toBeVisible();
	const canvas = dialog.locator("canvas");
	const old = await canvas.evaluate((c) => (c as HTMLCanvasElement).toDataURL());
	// Hold the debounce window open across assertions, even when tracing on a busy runner.
	await page.clock.pauseAt(new Date(2026, 0, 1, 0, 1));
	const pos = await heading.boundingBox();
	await dialog.getByLabel("Title above").fill("Sample");
	expect((await canvas.evaluate((c) => (c as HTMLCanvasElement).toDataURL())) === old).toBe(true);
	await expect(canvas).toBeVisible();
	await expect(download).toHaveCount(0);
	await page.clock.resume();
	const title = dialog.getByRole("slider", { name: "Title size" });
	await title.press("End");
	await expect(title).toHaveValue("80");
	const caption = dialog.getByRole("slider", { name: "Caption size" });
	await caption.press("Home");
	await expect(caption).toHaveValue("24");
	expect(await heading.boundingBox()).toEqual(pos);
	await dialog.getByRole("tab", { name: "Style" }).click();
	await dialog.locator("input[type=color]").fill("#193a58");
	await dialog.getByRole("slider", { name: "Corner rounding" }).press("End");
	for (const width of [768, 512]) {
		await dialog.getByRole("combobox", { name: "PNG size" }).click();
		await expect(page.getByRole("option")).toHaveCount(2);
		await page.getByRole("option", { name: new RegExp("^" + width) }).click();
		await expect(download).toBeVisible();
		const pending = page.waitForEvent("download");
		await download.click();
		const bytes = readFileSync(await (await pending).path());
		expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([
			width,
			(width * 1136) / 1024,
		]);
	}
});

test("keeps reset and removal beside their settings", async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 640 });
	await page.goto("/");
	await page.getByRole("button", { name: "QR code" }).click();
	const dialog = page.getByRole("dialog");
	await dialog.getByRole("tab", { name: "Style" }).click();
	const reset = dialog.getByRole("button", { name: "Reset style" });
	await expect(reset).toBeDisabled();
	await dialog.getByRole("button", { name: "Code color #115e59" }).click();
	await dialog.getByRole("slider").press("End");
	await reset.click();
	await expect(dialog.getByRole("slider")).toHaveValue("0");
	await expect(dialog.locator("input[type=color]")).toHaveValue("#111111");
	await dialog.getByRole("tab", { name: "Logo" }).click();
	const picker = dialog.locator("input[type=file]");
	await picker.focus();
	expect(
		await picker.evaluate(
			(el) =>
				el.getBoundingClientRect().top > el.closest("[role=tabpanel]")!.getBoundingClientRect().top,
		),
	).toBe(true);
	const name = "753983966_1339570958289114_2869912946561952552_n.PNG";
	await picker.setInputFiles({
		name,
		mimeType: "image/png",
		buffer: readFileSync("public/apple-touch-icon.png"),
	});
	await expect(dialog.getByTitle(name)).toHaveText("753983966 13…2552 n.png");
	await expect(dialog.getByRole("slider")).toHaveCount(2);
	const panel = dialog.getByRole("tabpanel");
	expect(await panel.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
	await dialog.getByRole("button", { name: "Remove logo" }).click();
	await expect(picker).toBeFocused();
	await expect(dialog.getByRole("slider")).toHaveCount(0);
});
