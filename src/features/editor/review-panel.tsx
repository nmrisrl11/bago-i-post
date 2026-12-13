import { CheckIcon, HashIcon, LinkIcon, TextSearchIcon, Trash2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Finding } from "@/rules/check-draft";
import type { Mode, RulesProfile } from "@/rules/profile";

type ReviewProps = {
	profile: RulesProfile;
	mode: Mode;
	findings: Finding[] | null;
	needsCheck: boolean;
	onReplace: (start: number, end: number, replacement: string) => void;
	onSelect: (start: number, end: number) => void;
};

const categories = [
	{ kind: "keyword", title: "Keywords", icon: TextSearchIcon },
	{ kind: "link", title: "Links", icon: LinkIcon },
	{ kind: "hashtag", title: "Hashtags", icon: HashIcon },
] as const;

function MatchActions({
	finding,
	onSelect,
	onReplace,
}: Pick<ReviewProps, "onSelect" | "onReplace"> & { finding: Finding }) {
	const { text, range, replacement, kind } = finding;
	if (!range) return null;
	const link = kind === "link";
	return (
		<li
			className={
				link
					? "flex w-full min-w-0 items-center gap-2 rounded-lg bg-card py-1 pr-1 pl-2.5 ring-1 ring-border"
					: "flex max-w-full flex-wrap items-center gap-1"
			}
		>
			<Button
				type="button"
				size="sm"
				variant={link ? "link" : "secondary"}
				title={text}
				className={
					link
						? "min-w-0 flex-1 justify-start px-0 text-left font-normal underline decoration-muted-foreground/50 underline-offset-4"
						: "h-auto min-h-8 max-w-full bg-review font-mono break-all whitespace-normal text-review-ink hover:bg-review hover:underline"
				}
				onClick={() => onSelect(range.start, range.end)}
			>
				{link ? <span className="truncate">{text}</span> : text}
				{finding.variantOf && (
					<span className="font-sans font-normal">form of “{finding.variantOf}”</span>
				)}
			</Button>
			{replacement !== undefined && (
				<Button
					type="button"
					size="sm"
					variant="ghost"
					className={
						link
							? "min-h-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
							: "h-auto min-h-8 max-w-full wrap-anywhere whitespace-normal"
					}
					aria-label={link ? `Remove link ${text}` : undefined}
					onClick={() => onReplace(range.start, range.end, replacement)}
				>
					{link ? (
						<>
							<Trash2Icon aria-hidden="true" />
							Remove
						</>
					) : (
						`Replace with “${replacement}”`
					)}
				</Button>
			)}
		</li>
	);
}

export function ReviewPanel({
	profile,
	mode,
	findings,
	needsCheck,
	onSelect,
	onReplace,
}: ReviewProps) {
	const { minimumOfficial, totalLimit } = profile.hashtags;
	const guidance = {
		keyword: profile.keywords.some((rule) => rule.scope === mode || rule.scope === "both")
			? "Paste a draft to flag prohibited terms."
			: null,
		link:
			profile.links[mode] === "off"
				? null
				: profile.links[mode] === "prohibited"
					? "Leave links out of your draft."
					: "Check links with a group admin.",
		hashtag:
			mode === "post"
				? `${minimumOfficial > 0 ? `At least ${minimumOfficial} official ${minimumOfficial === 1 ? "tag" : "tags"}. ` : ""}Up to ${totalLimit} total.`
				: null,
	};
	return (
		<section
			className="flex min-w-0 flex-col gap-5 border-t border-border bg-background p-4 sm:p-7 lg:border-t-0 lg:border-l"
			aria-labelledby="review-title"
		>
			<h2
				id="review-title"
				className="flex min-h-8 items-center text-xl font-semibold tracking-tight"
			>
				Review
			</h2>
			{needsCheck && (
				<p className="text-sm text-muted-foreground">
					Check again after changing your draft or mode.
				</p>
			)}
			{findings?.length === 0 ? (
				<p className="flex items-center gap-2 rounded-lg bg-success p-3 text-sm text-success-ink">
					<CheckIcon className="shrink-0" size={18} aria-hidden="true" /> No issues found in the
					published checks.
				</p>
			) : (
				<div className="flex flex-col gap-6 text-sm">
					{categories.map(({ kind, title, icon: Icon }) => {
						const items = findings?.filter((item) => item.kind === kind);
						if (items ? !items.length : !guidance[kind]) return null;
						const messages = items
							? [...new Set(items.map((item) => item.message))]
							: [guidance[kind]];
						const sources = profile.sources.filter(
							(source) => source.url && items?.some((item) => item.sourceId === source.id),
						);
						return (
							<section key={kind} className="flex min-w-0 flex-col gap-2">
								<h3 className="flex items-center gap-2 font-semibold">
									<Icon aria-hidden="true" className="size-4 text-muted-foreground" />
									{items && kind === "keyword" ? "Keyword matches" : title}
									{items && (
										<Badge className="bg-review text-review-ink tabular-nums">
											{items.length}
											{kind === "hashtag" && (items.length === 1 ? " issue" : " issues")}
										</Badge>
									)}
								</h3>
								{messages.map((message) => (
									<p key={message} className="text-muted-foreground">
										{message}
									</p>
								))}
								{items && kind !== "hashtag" && (
									<ul className="flex min-w-0 flex-wrap gap-2">
										{items.map((item) => (
											<MatchActions
												key={item.id}
												finding={item}
												onSelect={onSelect}
												onReplace={onReplace}
											/>
										))}
									</ul>
								)}
								{sources.map((source) => (
									<a
										key={source.id}
										className="wrap-anywhere underline underline-offset-2"
										href={source.url}
										target="_blank"
										rel="noreferrer"
									>
										{source.title}
									</a>
								))}
							</section>
						);
					})}
				</div>
			)}
			<p className="mt-auto pt-2 text-sm text-muted-foreground">
				Rules can change. Check the latest official {profile.name} posts before sharing.
			</p>
		</section>
	);
}
