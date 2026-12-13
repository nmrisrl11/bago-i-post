import { describe, expect, it } from "vitest";
import { checkDraft, draftTags, planNormalization } from "../../src/lib/rules/check-draft";
import { profileSchema, type RulesProfile } from "../../src/lib/rules/profile";

const sampleProfile: RulesProfile = {
	schemaVersion: 1,
	id: "sample",
	name: "Sample rules",
	revision: "1",
	verifiedOn: "2026-12-13",
	sources: [{ id: "sample-guide", title: "Example profile" }],
	keywords: [
		{
			id: "sample-promo",
			text: "promo",
			replacement: "offer",
			match: "whole-term",
			scope: "both",
			sourceId: "sample-guide",
		},
	],
	hashtags: {
		official: ["#ask", "#tip", "#share"],
		minimumOfficial: 1,
		totalLimit: 3,
		sourceId: "sample-guide",
	},
	links: { post: "prohibited", comment: "prohibited" },
};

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
		expect(draftTags("https://example.com/#ask #tip")).toEqual(["#tip"]);
		expect(
			checkDraft("https://example.com/#ask", "post", sampleProfile).map(({ id }) => id),
		).toEqual(["url:0", "missing-official"]);
	});

	it("accepts the sample and rejects inconsistent profiles", () => {
		expect(profileSchema.safeParse(sampleProfile).success).toBe(true);
		expect(profileSchema.safeParse({ ...sampleProfile, sources: [] }).success).toBe(false);
	});
});

it("reserves hashtag rules for posts and accepts mixed official and personal tags", () => {
	for (const text of ["#ASK #tip #share", "#personal #ASK #photos", "#ask"])
		expect(checkDraft(text, "post", sampleProfile)).toEqual([]);
	expect(
		checkDraft("#ask #tip #share #extra", "post", sampleProfile).map((item) => item.id),
	).toEqual(["hashtag-limit"]);
});
it("distinguishes links from email fragments and honors each mode", () => {
	const profile = profileSchema.parse({
		...sampleProfile,
		keywords: [
			{
				...sampleProfile.keywords[0],
				text: "@example.com",
				match: "literal-fragment",
				replacement: undefined,
			},
		],
		links: { post: "review", comment: "off" },
	});
	const text = "📷 user@example.com example.ph/page#ask. #tip";
	const result = checkDraft(text, "post", profile);
	expect(result.map((item) => item.text)).toEqual(["@example.com", "example.ph/page#ask"]);
	expect(result[1].message).toBe("reviewLinks");
	expect(checkDraft(text, "comment", profile)).toHaveLength(1);
	expect(checkDraft("www.example.com", "comment", sampleProfile)[0].message).toBe(
		"linksAreNotAllowed",
	);
});
it("normalizes spacing and repeated post tags without rewriting words, URLs or comment tags", () => {
	const original = "  Promo    text  \n\n\n  #Ask #ask https://example.com/#ask ";
	expect(planNormalization(original, "post")).toEqual({
		cleaned: "Promo text\n\n#Ask https://example.com/#ask",
		removedTags: 1,
		spacingChanged: true,
	});
	expect(planNormalization(original, "comment").cleaned).toContain("#Ask #ask");
});

describe("keyword variants", () => {
	const profile = profileSchema.parse({
		...sampleProfile,
		keywords: [
			{ ...sampleProfile.keywords[0], text: "kill", variants: ["kills", "killed", "killing"] },
		],
	});
	it.each(["post", "comment"] as const)(
		"selects the original spelling and full range in %s mode",
		(mode) => {
			const draft = "📌 KILLS, killed, killing! kill #ask";
			const findings = checkDraft(draft, mode, profile);
			expect(findings.map((f) => f.text)).toEqual(["KILLS", "killed", "killing", "kill"]);
			for (const hit of findings.slice(0, 3)) {
				expect(hit.variantOf).toBe("kill");
				expect(hit.replacement).toBeUndefined();
				expect(draft.slice(hit.range!.start, hit.range!.end)).toBe(hit.text);
			}
			expect(findings[3].variantOf).toBeUndefined();
		},
	);
	it("keeps boundaries around longer words, identifiers and combining marks", () => {
		expect(
			checkDraft(
				"skills skillful overkill skilled skilling _kills kills2 killingly ékills kills\u0301",
				"comment",
				profile,
			),
		).toEqual([]);
	});
	it("rejects ambiguous variants and fragment expansion", () => {
		for (const rule of [
			{ variants: ["kill"] },
			{ variants: ["kills", "KILLS"] },
			{ match: "literal-fragment" },
		]) {
			expect(
				profileSchema.safeParse({ ...profile, keywords: [{ ...profile.keywords[0], ...rule }] })
					.success,
			).toBe(false);
		}
	});
});

it.each(["post", "comment"] as const)("ignores disguised dots in %s", (mode) => {
	const text = "example[.]com example . com example.com";
	const links = checkDraft(text, mode, sampleProfile).filter((item) => item.kind === "link");
	expect(links.map((item) => item.text)).toEqual(["example.com"]);
});
