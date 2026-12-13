import { z } from "zod";

const sourceId = z.string().trim().min(1);
const scope = z.enum(["post", "comment", "both"]);

export const profileSchema = z
	.object({
		schemaVersion: z.literal(1),
		id: z.string().trim().min(1),
		name: z.string().trim().min(1).max(100),
		revision: z.string().trim().min(1),
		verifiedOn: z.iso.date(),
		sources: z.array(
			z.object({
				id: sourceId,
				title: z.string().trim().min(1),
				url: z.url({ protocol: /^https$/ }).optional(),
			}),
		),
		keywords: z
			.array(
				z.object({
					id: z.string().trim().min(1),
					text: z.string().trim().min(1).max(200),
					variants: z.array(z.string().trim().min(1).max(200)).max(32).optional(),
					replacement: z
						.string()
						.trim()
						.min(1)
						.max(200)
						.regex(/^[^\r\n]+$/u)
						.optional(),
					match: z.enum(["whole-term", "literal-fragment"]),
					scope,
					sourceId,
				}),
			)
			.max(1000),
		hashtags: z.object({
			official: z.array(z.string().regex(/^#[\p{L}\p{M}\p{N}_]+$/u)).max(1000),
			minimumOfficial: z.int().min(0),
			totalLimit: z.int().min(1),
			sourceId,
		}),
		links: z.object({
			post: z.enum(["review", "off", "prohibited"]),
			comment: z.enum(["review", "off", "prohibited"]),
		}),
	})
	.superRefine((profile, context) => {
		const sources = new Set(profile.sources.map((source) => source.id));
		const keywords = new Set(profile.keywords.map((keyword) => keyword.id));
		const wholeTerms = new Set(
			profile.keywords
				.filter((rule) => rule.match === "whole-term")
				.map((rule) => rule.text.toLowerCase()),
		);
		profile.keywords.forEach((rule, index) => {
			if (!rule.variants?.length) return;
			const path = ["keywords", index, "variants"];
			if (rule.match !== "whole-term") {
				context.addIssue({ code: "custom", path, message: "Only whole terms support variants." });
				return;
			}
			for (const variant of rule.variants) {
				const key = variant.toLowerCase();
				if (wholeTerms.has(key))
					context.addIssue({
						code: "custom",
						path,
						message: "Variants must be unique and distinct from listed terms.",
					});
				wholeTerms.add(key);
			}
		});
		const tags = new Set(profile.hashtags.official.map((tag) => tag.toLowerCase()));
		if (sources.size !== profile.sources.length || keywords.size !== profile.keywords.length) {
			context.addIssue({ code: "custom", message: "Source and keyword IDs must be unique." });
		}
		if ([profile.hashtags, ...profile.keywords].some((rule) => !sources.has(rule.sourceId))) {
			context.addIssue({ code: "custom", message: "Every rule must reference a listed source." });
		}
		if (tags.size !== profile.hashtags.official.length) {
			context.addIssue({
				code: "custom",
				path: ["hashtags", "official"],
				message: "Official tags must be unique.",
			});
		}
		if (profile.hashtags.minimumOfficial > Math.min(profile.hashtags.totalLimit, tags.size)) {
			context.addIssue({
				code: "custom",
				path: ["hashtags", "minimumOfficial"],
				message: "The official tag minimum exceeds the available tags or the total cap.",
			});
		}
	});

export type RulesProfile = z.infer<typeof profileSchema>;
export type Mode = "post" | "comment";

export const sampleProfile: RulesProfile = {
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
	links: { post: "review", comment: "review" },
};
