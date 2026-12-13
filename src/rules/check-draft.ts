import type { Mode, RulesProfile } from "./profile";

type TextRange = { start: number; end: number };
type Finding = {
	id: string;
	message: string;
	sourceId?: string;
	range?: TextRange;
	text?: string;
};

function rangeOf(match: RegExpMatchArray): TextRange {
	const start = match.index ?? 0;
	return { start, end: start + match[0].length };
}

function urlMatches(text: string) {
	return [...text.matchAll(/\b(?:https?:\/\/|www\.)[^\s<>"']+/giu)];
}

function hashtagMatches(text: string, urls = urlMatches(text)) {
	const ranges = urls.map(rangeOf);
	return [...text.matchAll(/(?<![\p{L}\p{M}\p{N}_#])#[\p{L}\p{M}\p{N}_]+/gu)].filter(
		(tag) =>
			!ranges.some((range) => range.start <= rangeOf(tag).start && rangeOf(tag).start < range.end),
	);
}

export function hashtagCount(text: string) {
	return hashtagMatches(text).length;
}

export function checkDraft(text: string, mode: Mode, profile: RulesProfile): Finding[] {
	const findings: Finding[] = [];
	for (const rule of profile.keywords) {
		if (rule.scope !== "both" && rule.scope !== mode) continue;
		const escaped = rule.text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		const pattern =
			rule.match === "whole-term"
				? `(?<![\\p{L}\\p{M}\\p{N}_])${escaped}(?![\\p{L}\\p{M}\\p{N}_])`
				: escaped;
		for (const match of text.matchAll(new RegExp(pattern, "giu"))) {
			const range = rangeOf(match);
			findings.push({
				id: `${rule.id}:${range.start}`,
				text: match[0],
				range,
				sourceId: rule.sourceId,
				message: "This term appears on the active keyword list.",
			});
		}
	}
	const urls = urlMatches(text);
	if (profile.links[mode] === "review") {
		for (const url of urls) {
			const range = rangeOf(url);
			findings.push({
				id: `url:${range.start}`,
				message: "Check this link with a group admin.",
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
				id: "missing-official",
				sourceId,
				message:
					minimumOfficial === 1
						? "Add an official hashtag that fits your post."
						: `Use at least ${minimumOfficial} different official hashtags.`,
			});
		}
		if (tags.length > totalLimit) {
			findings.push({
				id: "hashtag-limit",
				sourceId,
				message: `This post has ${tags.length} hashtags. The limit is ${totalLimit}.`,
			});
		}
	}
	return findings;
}
