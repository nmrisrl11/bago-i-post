import { topicHints } from "@/data/content";
import { suggestTags } from "@/lib/suggest-tags";
import { useTranslation } from "react-i18next";

import { hashtagStyles } from "./hashtag-styles";
import { cn } from "@/lib/utils";
import { draftTags } from "@/lib/rules/check-draft";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckIcon, SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { RulesProfile } from "@/lib/rules/profile";
type PickerProps = {
	hashtags: RulesProfile["hashtags"];
	draft: string;
	query: string;
	onQueryChange: (value: string) => void;
	onInsert: (tag: string) => void;
};
export function HashtagPicker({ hashtags, draft, query, onQueryChange, onInsert }: PickerProps) {
	const { t } = useTranslation();
	const tags = draftTags(draft);
	const count = tags.length;
	const selected = new Set(tags.map((tag) => tag.toLowerCase()));
	const officialCount = hashtags.official.filter((tag) => selected.has(tag.toLowerCase())).length;
	const full = count >= hashtags.totalLimit;
	const custom = "#" + query.trim().replace(/^#/u, "");
	const canAddCustom =
		/^#[\p{L}\p{M}\p{N}_]+$/u.test(custom) &&
		!hashtags.official.some((tag) => tag.toLowerCase() === custom.toLowerCase()) &&
		!selected.has(custom.toLowerCase());
	const reserved = hashtags.totalLimit - count <= hashtags.minimumOfficial - officialCount;
	const needle = query.trim().toLowerCase();
	const suggested = needle || full ? [] : suggestTags(draft, hashtags.official, topicHints);
	const matches = hashtags.official.filter((tag) => tag.toLowerCase().includes(needle));
	return (
		<section aria-labelledby="tags-title" className="flex flex-col gap-3">
			<div className="flex flex-wrap items-center justify-between gap-2 text-sm">
				<label id="tags-title" className="font-semibold" htmlFor="tag-filter">
					{t("officialHashtags")}
				</label>
				<span className="text-muted-foreground tabular-nums">
					{count} / {hashtags.totalLimit} {t("total")}
				</span>
			</div>
			<div className="flex flex-wrap items-center gap-2">
				<div className="relative min-w-0 flex-1">
					<SearchIcon
						aria-hidden="true"
						className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
					/>
					<Input
						id="tag-filter"
						className="h-9 bg-editor pl-9"
						placeholder={t("findAHashtag")}
						value={query}
						onChange={(event) => onQueryChange(event.target.value)}
					/>
				</div>
			</div>
			{suggested.length > 0 && (
				<div
					className="flex flex-wrap items-center gap-1.5"
					role="group"
					aria-label={t("suggested")}
				>
					<span className="mr-1 text-xs font-medium text-muted-foreground">{t("suggested")}</span>
					{suggested.map((tag) => (
						<Button
							key={tag}
							variant="outline"
							className={hashtagStyles}
							onClick={() => onInsert(tag)}
						>
							{tag}
						</Button>
					))}
				</div>
			)}
			<ScrollArea
				key={needle}
				viewportLabel={t("hashtagChoices")}
				className="h-30 min-w-0 rounded-lg"
			>
				<div className="flex flex-wrap gap-2 py-1 pr-4 pl-1">
					{canAddCustom && (
						<Button
							variant="outline"
							disabled={full || reserved}
							className={hashtagStyles}
							onClick={() => onInsert(custom)}
						>
							{t("add")} {custom}
						</Button>
					)}
					{matches
						.filter((tag) => !suggested.includes(tag))
						.map((tag) => (
							<Button
								key={tag}
								variant={selected.has(tag.toLowerCase()) ? "default" : "secondary"}
								disabled={full || selected.has(tag.toLowerCase())}
								className={cn(
									hashtagStyles,
									"underline-offset-2 enabled:hover:underline data-[added=true]:opacity-100",
								)}
								data-added={selected.has(tag.toLowerCase())}
								onClick={() => onInsert(tag)}
							>
								{selected.has(tag.toLowerCase()) && <CheckIcon aria-label={t("added")} />}
								{tag}
							</Button>
						))}
					{!canAddCustom && matches.length === 0 && (
						<p className="text-sm text-muted-foreground">{t("noMatchingHashtags")}</p>
					)}
				</div>
			</ScrollArea>
			<p className="text-sm text-muted-foreground">
				{full
					? t("tagLimitReached")
					: reserved
						? t("reservedTag")
						: officialCount
							? t("extraTag")
							: t("tagHint")}
			</p>
		</section>
	);
}
