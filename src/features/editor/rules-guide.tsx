import { appCopy } from "@/data/content";
import { OfficialPosts } from "./official-posts";
import { hashtagStyles } from "./hashtag-styles";
import { useState } from "react";
import { BookOpenIcon, HashIcon, Link2OffIcon, SearchIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Mode, RulesProfile } from "@/lib/rules/profile";

const formatDate = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" });

function RuleList({
	items,
	hashtags = false,
}: {
	items: { text: string; variants?: string[] }[];
	hashtags?: boolean;
}) {
	const [search, setSearch] = useState("");
	const needle = search.trim().toLowerCase();
	const results = items.filter(
		({ text, variants }) =>
			text.toLowerCase().includes(needle) ||
			variants?.some((form) => form.toLowerCase().includes(needle)),
	);
	const label = hashtags ? appCopy.officialHashtags : appCopy.prohibitedKeywords;
	return (
		<div className="flex min-w-0 flex-col gap-3">
			<div className="relative">
				<SearchIcon
					aria-hidden="true"
					className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
				/>
				<Input
					type="search"
					aria-label={appCopy.searchRules}
					placeholder={hashtags ? appCopy.searchHashtags : appCopy.searchKeywords}
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					className="h-9 bg-editor pl-9"
				/>
			</div>
			<ScrollArea
				key={needle}
				viewportLabel={label}
				className="h-[clamp(7rem,min(38dvh,100dvh-25rem),20rem)] min-w-0 rounded-md"
			>
				{results.length === 0 ? (
					<p className="py-8 text-center text-muted-foreground">{appCopy.noRulesFound}</p>
				) : (
					<ul
						className={
							hashtags
								? "flex flex-wrap gap-2 pr-4"
								: "grid grid-cols-2 gap-x-4 pr-4 sm:grid-cols-3"
						}
					>
						{results.map(({ text: item, variants }) => (
							<li key={item} className={hashtags ? "max-w-full" : "py-2 font-medium wrap-anywhere"}>
								{hashtags ? (
									<Badge variant="secondary" className={hashtagStyles}>
										{item}
									</Badge>
								) : (
									<>
										<span>{item}</span>
										{needle && variants?.length && (
											<span className="mt-1 block text-xs font-normal text-muted-foreground">
												{appCopy.alsoChecks} {variants.join(", ")}
											</span>
										)}
									</>
								)}
							</li>
						))}
					</ul>
				)}
			</ScrollArea>
		</div>
	);
}

export function RulesGuide({ profile, mode }: { profile: RulesProfile; mode: Mode }) {
	const keywords = profile.keywords.filter((rule) => rule.scope === mode || rule.scope === "both");
	const tags = profile.hashtags.official.map((text) => ({ text }));
	const post = mode === "post";
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="outline" className="min-h-9 pointer-coarse:min-h-11">
					<BookOpenIcon className="max-[360px]:hidden" aria-hidden="true" />
					{appCopy.viewRules}
				</Button>
			</DialogTrigger>
			<DialogContent className="grid-cols-[minmax(0,1fr)] gap-3 p-4 sm:max-w-xl sm:gap-4 sm:p-6">
				<DialogHeader className="gap-1 pr-6">
					<DialogTitle className="text-lg font-semibold tracking-tight sm:text-xl">
						{appCopy.rulesTitle(profile.name, mode)}
					</DialogTitle>
					<DialogDescription>
						{appCopy.updated}{" "}
						<time dateTime={profile.verifiedOn}>
							{formatDate.format(new Date(profile.verifiedOn))}
						</time>
					</DialogDescription>
				</DialogHeader>
				<ul className="flex flex-col gap-2 text-sm leading-5 [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground">
					{profile.links[mode] !== "off" && (
						<li className="flex gap-2.5">
							<Link2OffIcon aria-hidden="true" />
							{profile.links[mode] === "prohibited" ? appCopy.noLinks : appCopy.confirmLinks}
						</li>
					)}
					{post && (
						<li className="flex gap-2.5">
							<HashIcon aria-hidden="true" />
							<span>
								{appCopy.tagLimits(profile.hashtags.minimumOfficial, profile.hashtags.totalLimit)}
							</span>
						</li>
					)}
				</ul>
				{post ? (
					<Tabs defaultValue="keywords" className="min-w-0 gap-3">
						<TabsList
							aria-label={appCopy.ruleCategories}
							className="w-full group-data-horizontal/tabs:h-9"
						>
							<TabsTrigger value="keywords" className="max-sm:text-xs">
								{appCopy.keywords}{" "}
								<span className="text-xs text-muted-foreground tabular-nums">
									{keywords.length}
								</span>
							</TabsTrigger>
							<TabsTrigger value="hashtags" className="max-sm:text-xs">
								{appCopy.hashtags}{" "}
								<span className="text-xs text-muted-foreground tabular-nums">{tags.length}</span>
							</TabsTrigger>
						</TabsList>
						<TabsContent value="keywords" tabIndex={-1}>
							<RuleList items={keywords} />
						</TabsContent>
						<TabsContent value="hashtags" tabIndex={-1}>
							<RuleList items={tags} hashtags />
						</TabsContent>
					</Tabs>
				) : (
					<div className="flex flex-col gap-3">
						<h3 className="font-semibold">
							{appCopy.prohibitedKeywords} ({keywords.length})
						</h3>
						<RuleList items={keywords} />
					</div>
				)}
				<p className="pt-1 text-sm text-muted-foreground">
					<OfficialPosts profile={profile} />
				</p>
			</DialogContent>
		</Dialog>
	);
}
