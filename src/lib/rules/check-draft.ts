import type { Mode, RulesProfile } from "./profile";

type TextRange = { start: number; end: number };
export type Finding = {
	id: string;
	kind: "keyword" | "link" | "hashtag";
	message:
		| "keywordGuidance"
		| "linksAreNotAllowed"
		| "reviewLinks"
		| "addAnOfficialHashtag"
		| "minimumTags"
		| "tooManyTags";
	count?: number;
	sourceId?: string;
	range?: TextRange;
	text?: string;
	replacement?: string;
	variantOf?: string;
};

function rangeOf(match: RegExpMatchArray): TextRange {
	const start = match.index ?? 0;
	return { start, end: start + match[0].length };
}

function urlMatches(text: string) {
	const pattern =
		/(?<![\p{L}\p{N}_@.-])(?:(?:https?:\/\/|www\.)[^\s<>"']+|(?:[a-z0-9][a-z0-9-]{0,62}\.)+(?:com|org|net|edu|gov|ph|io|co|me|app|dev|info|xyz|tv|ly|to|gg|link|online|site|ai)(?![\p{L}\p{N}_-])(?:[/?#][^\s<>"']*)?)/giu;
	return Array.from(text.matchAll(pattern), (match) => {
		match[0] = match[0].replace(/[.,!?:;\]}]+$/u, "");
		if (match[0].endsWith(")") && !match[0].includes("(")) match[0] = match[0].replace(/\)+$/u, "");
		return match;
	});
}

export function hashtagMatches(text: string, urls = urlMatches(text)) {
	const ranges = urls.map(rangeOf);
	return [...text.matchAll(/(?<![\p{L}\p{M}\p{N}_#])#[\p{L}\p{M}\p{N}_]+/gu)].filter(
		(tag) =>
			!ranges.some((range) => range.start <= rangeOf(tag).start && rangeOf(tag).start < range.end),
	);
}

export function draftTags(text: string) {
	return hashtagMatches(text).map((tag) => tag[0]);
}

export function hashtagCount(text: string) {
	return hashtagMatches(text).length;
}

export function checkDraft(text: string, mode: Mode, profile: RulesProfile): Finding[] {
	const findings: Finding[] = [];
	for (const rule of profile.keywords) {
		if (rule.scope !== "both" && rule.scope !== mode) continue;
		const escaped = [rule.text, ...(rule.variants ?? [])]
			.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
			.join("|");
		const pattern =
			rule.match === "whole-term"
				? `(?<![\\p{L}\\p{M}\\p{N}_])(?:${escaped})(?![\\p{L}\\p{M}\\p{N}_])`
				: escaped;
		for (const match of text.matchAll(new RegExp(pattern, "giu"))) {
			const range = rangeOf(match);
			const variant = rule.variants?.some((form) => form.toLowerCase() === match[0].toLowerCase());
			findings.push({
				kind: "keyword",
				id: `keyword:${rule.id}:${range.start}`,
				text: match[0],
				range,
				sourceId: rule.sourceId,
				message: "keywordGuidance",
				variantOf: variant ? rule.text : undefined,
				replacement: variant ? undefined : rule.replacement,
			});
		}
	}
	const urls = urlMatches(text);
	if (profile.links[mode] !== "off") {
		for (const url of urls) {
			const range = rangeOf(url);
			findings.push({
				kind: "link",
				id: `url:${range.start}`,
				message: profile.links[mode] === "prohibited" ? "linksAreNotAllowed" : "reviewLinks",
				replacement: "",
				text: url[0],
				range,
			});
		}
	}
	findings.sort((left, right) => (left.range?.start ?? 0) - (right.range?.start ?? 0));
	if (mode === "post") {
		const tags = hashtagMatches(text, urls);
		const official = new Set(profile.hashtags.official.map((tag) => tag.toLowerCase()));
		const officialCount = new Set(
			tags.map((tag) => tag[0].toLowerCase()).filter((tag) => official.has(tag)),
		).size;
		const { minimumOfficial, totalLimit, sourceId } = profile.hashtags;
		if (officialCount < minimumOfficial) {
			findings.push({
				kind: "hashtag",
				id: "missing-official",
				sourceId,
				message: minimumOfficial === 1 ? "addAnOfficialHashtag" : "minimumTags",
			});
		}
		if (tags.length > totalLimit) {
			findings.push({
				kind: "hashtag",
				id: "hashtag-limit",
				sourceId,
				message: "tooManyTags",
				count: tags.length,
			});
		}
	}
	return findings;
}

export function planNormalization(text: string, mode: Mode) {
	let removedTags = 0;
	let result = text;
	if (mode === "post") {
		const seen = new Set<string>();
		const parts: string[] = [];
		let cursor = 0;
		for (const tag of hashtagMatches(text)) {
			const key = tag[0].toLowerCase();
			if (seen.has(key)) {
				removedTags++;
				const { start, end } = rangeOf(tag);
				parts.push(text.slice(cursor, start));
				cursor = end;
			}
			seen.add(key);
		}
		parts.push(text.slice(cursor));
		result = parts.join("");
	}
	const cleaned = result
		.split("\n")
		.map((line) => line.trim().replace(/[ \t]+/gu, " "))
		.join("\n")
		.replace(/\n{3,}/gu, "\n\n")
		.trim();
	return { cleaned, removedTags, spacingChanged: result !== cleaned };
}
export function normalizeDraft(text: string, mode: Mode) {
	return planNormalization(text, mode).cleaned;
}
