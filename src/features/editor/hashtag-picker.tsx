import { SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { RulesProfile } from "@/rules/profile";
type PickerProps = {
	hashtags: RulesProfile["hashtags"];
	count: number;
	query: string;
	onQueryChange: (value: string) => void;
	onInsert: (tag: string) => void;
};
export function HashtagPicker({ hashtags, count, query, onQueryChange, onInsert }: PickerProps) {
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
				<div className="relative min-w-36 basis-full sm:flex-1 sm:basis-auto">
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
				{matches.slice(0, 12).map((tag) => (
					<Button
						key={tag}
						variant="secondary"
						className="h-auto min-h-9 max-w-full wrap-anywhere whitespace-normal"
						onClick={() => onInsert(tag)}
					>
						{tag}
					</Button>
				))}
			</div>
			{matches.length === 0 && (
				<p className="text-sm text-muted-foreground">No matching hashtags.</p>
			)}
			{matches.length > 12 && (
				<p className="text-sm text-muted-foreground">
					Showing 12 of {matches.length}. Search to find more.
				</p>
			)}
		</section>
	);
}
