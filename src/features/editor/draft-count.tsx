import { useMemo } from "react";
import { useTranslation } from "react-i18next";
const segmenter =
	typeof Intl.Segmenter === "function"
		? new Intl.Segmenter(undefined, { granularity: "grapheme" })
		: null;
function countCharacters(text: string) {
	if (!segmenter) return Array.from(text).length;
	let count = 0;
	for (const _ of segmenter.segment(text)) count++;
	return count;
}
export function DraftCount({ draft }: { draft: string }) {
	const { t } = useTranslation();
	const count = useMemo(() => countCharacters(draft), [draft]);
	return (
		<span
			id="draft-count"
			className="pointer-events-none block px-4 pt-2 pb-3 text-right text-xs text-muted-foreground tabular-nums select-none"
		>
			{t("characters", { count })}
		</span>
	);
}
