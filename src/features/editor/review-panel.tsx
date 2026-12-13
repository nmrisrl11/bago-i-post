import { useTranslation } from "react-i18next";

import { OfficialPosts } from "./official-posts";
import { CheckIcon, HashIcon, LinkIcon, TextSearchIcon, Trash2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Finding } from "@/lib/rules/check-draft";
import type { Mode, RulesProfile } from "@/lib/rules/profile";

type ReviewProps = {
	draft: string;
	profile: RulesProfile;
	mode: Mode;
	findings: Finding[] | null;
	needsCheck: boolean;
	onReplace: (start: number, end: number, replacement: string) => void;
	onSelect: (start: number, end: number) => void;
};

function MatchActions({
	line,
	finding,
	onSelect,
	onReplace,
}: Pick<ReviewProps, "onSelect" | "onReplace"> & { finding: Finding; line?: number }) {
	const { t } = useTranslation();
	const { text, range, replacement, kind } = finding;
	if (!range) return null;
	const link = kind === "link";
	return (
		<li
			className={
				link
					? "flex w-full min-w-0 items-center gap-2 rounded-lg bg-card py-1 pr-1 pl-2.5 ring-1 ring-border max-[399px]:flex-wrap"
					: "flex max-w-full flex-wrap items-center gap-1"
			}
		>
			{line && (
				<span className="shrink-0 text-xs text-muted-foreground tabular-nums max-[399px]:w-full">
					{t("line", { number: line })}
				</span>
			)}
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
					<span className="font-sans font-normal">{t("variant", { term: finding.variantOf })}</span>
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
					aria-label={link ? t("removeLink", { url: text ?? "" }) : undefined}
					onClick={() => onReplace(range.start, range.end, replacement)}
				>
					{link ? (
						<>
							<Trash2Icon aria-hidden="true" />
							{t("remove")}
						</>
					) : (
						t("replaceWith", { value: replacement })
					)}
				</Button>
			)}
		</li>
	);
}

export function ReviewPanel({
	draft,
	profile,
	mode,
	findings,
	needsCheck,
	onSelect,
	onReplace,
}: ReviewProps) {
	const { t } = useTranslation();
	const lines = new Map<string, number>();
	if (findings && draft.includes("\n")) {
		// Findings arrive in source order. Walk the line breaks once.
		let next = draft.indexOf("\n"),
			line = 1;
		for (const item of findings) {
			if (!item.range) continue;
			while (next !== -1 && next < item.range.start) {
				line++;
				next = draft.indexOf("\n", next + 1);
			}
			lines.set(item.id, line);
		}
	}
	const categories = [
		{ kind: "keyword", title: t("keywords"), icon: TextSearchIcon },
		{ kind: "link", title: t("links"), icon: LinkIcon },
		{ kind: "hashtag", title: t("hashtags"), icon: HashIcon },
	] as const;
	const { minimumOfficial, totalLimit } = profile.hashtags;
	const guidance = {
		keyword: profile.keywords.some((rule) => rule.scope === mode || rule.scope === "both")
			? t("keywordHint")
			: null,
		link:
			profile.links[mode] === "off"
				? null
				: profile.links[mode] === "prohibited"
					? t("noLinks")
					: t("linkHint"),
		hashtag: mode === "post" ? t("tagLimits", { count: minimumOfficial, max: totalLimit }) : null,
	};
	return (
		<section
			className="flex min-w-0 flex-col gap-5 border-t border-border bg-background p-[min(1rem,5vw)] sm:p-7 lg:@4xl/editor:border-t-0 lg:@4xl/editor:border-l"
			aria-labelledby="review-title"
		>
			<h2
				id="review-title"
				className="flex min-h-8 items-center text-xl font-semibold tracking-tight"
			>
				{t("review")}
			</h2>
			<p
				aria-live="polite"
				aria-atomic="true"
				className="text-sm text-muted-foreground empty:sr-only"
			>
				{needsCheck ? t("staleResult") : null}
			</p>
			{findings?.length === 0 ? (
				<p className="flex items-center gap-2 rounded-lg bg-success p-3 text-sm text-success-ink">
					<CheckIcon className="shrink-0" size={18} aria-hidden="true" /> {t("cleanResult")}
				</p>
			) : (
				<div className="flex flex-col gap-6 text-sm">
					{categories.map(({ kind, title, icon: Icon }) => {
						const items = findings?.filter((item) => item.kind === kind);
						if (items ? !items.length : !guidance[kind]) return null;
						const messages = items
							? [
									...new Set(
										items.map((item) =>
											t(item.message, { count: item.count, min: minimumOfficial, max: totalLimit }),
										),
									),
								]
							: [guidance[kind]];
						const sources = profile.sources.filter(
							(source) => source.url && items?.some((item) => item.sourceId === source.id),
						);
						return (
							<section key={kind} className="flex min-w-0 flex-col gap-2">
								<h3 className="flex items-center gap-2 font-semibold">
									<Icon aria-hidden="true" className="size-4 text-muted-foreground" />
									{items && kind === "keyword" ? t("keywordMatches") : title}
									{items && (
										<Badge className="bg-review text-review-ink tabular-nums">
											{kind === "hashtag" ? t("issueCount", { count: items.length }) : items.length}
										</Badge>
									)}
								</h3>
								{messages.map((message) => (
									<p key={message} className="text-muted-foreground">
										{message}
									</p>
								))}
								{items && kind !== "hashtag" && (
									<ul
										aria-label={title}
										className="-m-1 flex max-h-[clamp(10rem,32svh,16rem)] min-w-0 flex-wrap gap-2 overflow-y-auto p-1"
									>
										{items.map((item) => (
											<MatchActions
												line={lines.get(item.id)}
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
				<OfficialPosts profile={profile} />
			</p>
		</section>
	);
}
