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
		links: z.object({ post: z.enum(["review", "off"]), comment: z.enum(["review", "off"]) }),
	})
	.superRefine((profile, context) => {
		const sources = new Set(profile.sources.map((source) => source.id));
		const keywords = new Set(profile.keywords.map((keyword) => keyword.id));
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
