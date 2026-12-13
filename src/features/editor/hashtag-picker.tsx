import { hashtagStyles } from "./hashtag-styles";
import { cn } from "@/lib/utils";
import { draftTags } from "@/rules/check-draft";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckIcon, SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { RulesProfile } from "@/rules/profile";
type PickerProps = {
	hashtags: RulesProfile["hashtags"];
	draft: string;
	query: string;
	onQueryChange: (value: string) => void;
	onInsert: (tag: string) => void;
};
export function HashtagPicker({ hashtags, draft, query, onQueryChange, onInsert }: PickerProps) {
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
	const matches = hashtags.official.filter((tag) => tag.toLowerCase().includes(needle));
	return (
		<section aria-labelledby="tags-title" className="flex flex-col gap-3">
			<div className="flex items-center justify-between gap-2 text-sm">
				<label id="tags-title" className="font-semibold" htmlFor="tag-filter">
					Official hashtags
				</label>
				<span className="text-muted-foreground tabular-nums">
					{count} / {hashtags.totalLimit} total
				</span>
			</div>
			<div className="flex flex-wrap items-center gap-2">
				<div className="relative min-w-36 flex-1">
					<SearchIcon
						aria-hidden="true"
						className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
					/>
					<Input
						id="tag-filter"
						className="h-9 bg-editor pl-9"
						placeholder="Find a hashtag"
						value={query}
						onChange={(event) => onQueryChange(event.target.value)}
					/>
				</div>
			</div>
			<ScrollArea key={needle} viewportLabel="Hashtag choices" className="h-30 min-w-0 rounded-lg">
				<div className="flex flex-wrap gap-2 py-1 pr-4 pl-1">
					{canAddCustom && (
						<Button
							variant="outline"
							disabled={full || reserved}
							className={hashtagStyles}
							onClick={() => onInsert(custom)}
						>
							Add {custom}
						</Button>
					)}
					{matches.map((tag) => (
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
							{selected.has(tag.toLowerCase()) && <CheckIcon aria-label="Added" />}
							{tag}
						</Button>
					))}
					{!canAddCustom && matches.length === 0 && (
						<p className="text-sm text-muted-foreground">No matching hashtags.</p>
					)}
				</div>
			</ScrollArea>
			<p className="text-sm text-muted-foreground">
				{full
					? "Tag limit reached. Edit the draft to change tags."
					: reserved
						? "Choose an official tag for the last spot."
						: officialCount
							? "You can add another official tag or your own."
							: "Choose at least one official tag. You can also add your own."}
			</p>
		</section>
	);
}
