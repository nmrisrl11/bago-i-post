import { describe, expect, it } from "vitest";
import { checkDraft, hashtagCount } from "../../src/rules/check-draft";
import { profileSchema, sampleProfile } from "../../src/rules/profile";

describe("draft checks", () => {
	it("uses whole terms and preserves UTF-16 offsets", () => {
		const findings = checkDraft("📌 (PROMO) and promotion", "comment", sampleProfile);
		expect(findings).toHaveLength(1);
		expect(findings[0]).toMatchObject({ text: "PROMO", range: { start: 4, end: 9 } });
	});

	it("checks official tags and caps only in post mode", () => {
		expect(checkDraft("#ASK", "post", sampleProfile)).toEqual([]);
		expect(checkDraft("#one #two #three #four", "post", sampleProfile).map(({ id }) => id)).toEqual(
			["missing-official", "hashtag-limit"],
		);
		expect(checkDraft("Any tips?", "comment", sampleProfile)).toEqual([]);
	});

	it("flags links for review and excludes URL fragments from the tag count", () => {
		expect(hashtagCount("https://example.com/#ask #tip")).toBe(1);
		expect(
			checkDraft("https://example.com/#ask", "post", sampleProfile).map(({ id }) => id),
		).toEqual(["url:0", "missing-official"]);
	});

	it("accepts the sample and rejects inconsistent profiles", () => {
		expect(profileSchema.safeParse(sampleProfile).success).toBe(true);
		expect(profileSchema.safeParse({ ...sampleProfile, sources: [] }).success).toBe(false);
	});
});
