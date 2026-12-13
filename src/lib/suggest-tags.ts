// Match literal topics first. Generic intent hints never introduce a tag outside the profile.
export function suggestTags(
	draft: string,
	official: readonly string[],
	hints: Record<string, string[]>,
) {
	const words = new Set(
		draft
			.toLowerCase()
			.replace(/(?:https?:\/\/|www\.|#)\S+/gu, " ")
			.match(/[\p{L}\p{N}_]+/gu),
	);
	const chosen = new Set(draft.toLowerCase().match(/#[\p{L}\p{N}_]+/gu));
	return official
		.flatMap((tag) => {
			const lower = tag.toLowerCase();
			if (chosen.has(lower)) return [];
			const topic = lower.slice(1);
			const score = words.has(topic)
				? 2
				: Object.hasOwn(hints, topic) && hints[topic].some((word) => words.has(word))
					? 1
					: 0;
			return score ? [{ tag, score }] : [];
		})
		.sort((a, b) => b.score - a.score)
		.slice(0, 3)
		.map(({ tag }) => tag);
}
