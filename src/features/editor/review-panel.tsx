import { CheckIcon, HashIcon, LinkIcon, TextSearchIcon, TriangleAlertIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { checkDraft } from "@/rules/check-draft";
import { sampleProfile, type Mode, type RulesProfile } from "@/rules/profile";
type ReviewProps = {
	profile: RulesProfile;
	mode: Mode;
	findings: ReturnType<typeof checkDraft> | null;
	needsCheck: boolean;
	onSelect: (start: number, end: number) => void;
};
export function ReviewPanel({ profile, mode, findings, needsCheck, onSelect }: ReviewProps) {
	const { minimumOfficial, totalLimit } = profile.hashtags;
	const hasKeywords = profile.keywords.some((rule) => rule.scope === mode || rule.scope === "both");
	return (
		<section
			className="flex min-w-0 flex-col gap-5 border-t border-border bg-background p-5 sm:p-7 lg:border-t-0 lg:border-l"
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
					Draft or rules changed. Check the draft again.
				</p>
			)}
			{!findings && (
				<ul className="flex flex-col gap-5 text-sm">
					{hasKeywords && (
						<li className="flex gap-3">
							<TextSearchIcon
								className="mt-0.5 size-5 shrink-0 text-muted-foreground"
								aria-hidden="true"
							/>
							<div>
								<h3 className="font-semibold">Keywords</h3>
								<p className="mt-1 text-muted-foreground">Find terms on the active keyword list.</p>
							</div>
						</li>
					)}
					{mode === "post" && (
						<li className="flex gap-3">
							<HashIcon
								className="mt-0.5 size-5 shrink-0 text-muted-foreground"
								aria-hidden="true"
							/>
							<div>
								<h3 className="font-semibold">Hashtags</h3>
								<p className="mt-1 text-muted-foreground">
									{minimumOfficial > 0 && (
										<>
											At least {minimumOfficial} official {minimumOfficial === 1 ? "tag" : "tags"}
											.{" "}
										</>
									)}
									Up to {totalLimit} total.
								</p>
							</div>
						</li>
					)}
					{profile.links[mode] === "review" && (
						<li className="flex gap-3">
							<LinkIcon
								className="mt-0.5 size-5 shrink-0 text-muted-foreground"
								aria-hidden="true"
							/>
							<div>
								<h3 className="font-semibold">Links</h3>
								<p className="mt-1 text-muted-foreground">Flag web addresses for manual review.</p>
							</div>
						</li>
					)}
				</ul>
			)}
			{findings && findings.length === 0 && (
				<p className="flex items-center gap-2 rounded-md bg-success p-3 text-sm text-success-ink">
					<CheckIcon className="shrink-0" size={18} aria-hidden="true" /> No issues found in the
					published checks.
				</p>
			)}
			{findings && findings.length > 0 && (
				<ul className="space-y-2.5">
					{findings.map((finding) => {
						const source = profile.sources.find((item) => item.id === finding.sourceId);
						const range = finding.range;
						return (
							<li
								key={finding.id}
								className="review-finding flex gap-2.5 rounded-md border p-3 text-sm"
							>
								<TriangleAlertIcon className="mt-0.5 shrink-0" size={17} aria-hidden="true" />
								<div className="min-w-0 space-y-1">
									{range && (
										<Button
											variant="link"
											size="sm"
											type="button"
											className="h-auto max-w-full justify-start px-0 text-left font-mono break-all whitespace-normal text-inherit underline"
											onClick={() => {
												onSelect(range.start, range.end);
											}}
										>
											{finding.text}
										</Button>
									)}
									<p>{finding.message}</p>
									{source?.url && (
										<a
											className="inline-block wrap-anywhere underline underline-offset-2"
											href={source.url}
											target="_blank"
											rel="noreferrer"
										>
											{source.title}
										</a>
									)}
								</div>
							</li>
						);
					})}
				</ul>
			)}

			<p className="mt-auto pt-5 text-sm text-muted-foreground">
				{profile === sampleProfile
					? "Using sample rules. Load your group’s rules to check against them."
					: "Group admins make the final moderation decisions."}
			</p>
		</section>
	);
}
