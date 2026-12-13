import { useRef, useState, type ChangeEvent } from "react";
import { CheckIcon, ClipboardIcon, HashIcon, TriangleAlertIcon, UploadIcon } from "lucide-react";
import { ThemeSelect } from "./components/theme-select";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { checkDraft, hashtagCount } from "./rules/check-draft";
import { profileSchema, sampleProfile, type Mode, type RulesProfile } from "./rules/profile";

export function App() {
	const [draft, setDraft] = useState("");
	const [mode, setMode] = useState<Mode>("post");
	const [profile, setProfile] = useState<RulesProfile>(sampleProfile);
	const [findings, setFindings] = useState<ReturnType<typeof checkDraft> | null>(null);
	const [needsCheck, setNeedsCheck] = useState(false);
	const [status, setStatus] = useState({ message: "", error: false });
	const [tagQuery, setTagQuery] = useState("");
	const textarea = useRef<HTMLTextAreaElement>(null);
	const fileInput = useRef<HTMLInputElement>(null);

	function announce(message: string, error = false) {
		setStatus({ message, error });
	}

	function invalidateCheck() {
		setNeedsCheck(needsCheck || findings !== null);
		setFindings(null);
		announce("");
	}

	function updateDraft(text: string) {
		setDraft(text);
		invalidateCheck();
	}

	function check() {
		const result = checkDraft(draft, mode, profile);
		setFindings(result);
		setNeedsCheck(false);
		announce(
			result.length === 0
				? "No issues found in the published checks."
				: `${result.length} ${result.length === 1 ? "item" : "items"} to review.`,
		);
	}

	async function copy() {
		try {
			await navigator.clipboard.writeText(draft);
			announce("Draft copied.");
		} catch {
			textarea.current?.focus();
			textarea.current?.select();
			announce("Clipboard access was unavailable. Copy the selected draft manually.", true);
		}
	}

	async function importProfile(event: ChangeEvent<HTMLInputElement>) {
		const input = event.currentTarget;
		const file = input.files?.[0];
		input.value = "";
		if (!file) return;
		try {
			if (file.size > 250_000) {
				announce("Choose a rules file smaller than 250 KB.", true);
				return;
			}
			const result = profileSchema.safeParse(JSON.parse(await file.text()));
			if (!result.success) {
				const issue = result.error.issues[0];
				const field = issue.path.join(".");
				announce(
					field ? `Rules file · ${field}. ${issue.message}` : `Rules file · ${issue.message}`,
					true,
				);
				return;
			}
			setProfile(result.data);
			setTagQuery("");
			invalidateCheck();
			announce(`Loaded ${result.data.name}.`);
		} catch {
			announce("Could not read that rules file. Choose a valid JSON file.", true);
		}
	}

	const shownTags = profile.hashtags.official.filter((tag) =>
		tag.toLowerCase().includes(tagQuery.trim().toLowerCase()),
	);
	const canUseDraft = draft.trim().length > 0;
	const checked = findings !== null;

	return (
		<>
			<header className="border-b border-border">
				<div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-3 px-5 py-3 sm:px-8 md:grid-cols-[auto_1fr_auto]">
					<div className="flex items-center gap-2 sm:gap-3">
						<img src="/brand/logo.webp" width="40" height="40" alt="" />
						<span className="text-xl font-bold tracking-tight sm:text-2xl">Bago I-post</span>
					</div>
					<div className="col-span-2 row-start-2 flex items-center justify-between gap-3 md:col-span-1 md:row-start-auto md:justify-end">
						<span className="text-sm wrap-anywhere text-muted-foreground">
							Active rules ·{" "}
							<strong className="font-semibold text-foreground">{profile.name}</strong>
						</span>
						<input
							ref={fileInput}
							type="file"
							accept=".json,application/json"
							className="hidden"
							aria-label="Rules file"
							onChange={importProfile}
						/>
						<Button variant="outline" type="button" onClick={() => fileInput.current?.click()}>
							<UploadIcon aria-hidden="true" /> Load rules
						</Button>
					</div>
					<ThemeSelect />
				</div>
			</header>

			<main className="mx-auto max-w-6xl px-5 pt-7 pb-8 sm:px-8 sm:pt-10">
				<p className="mb-2 text-sm font-medium text-muted-foreground">Check muna, then post.</p>
				<h1 className="max-w-3xl text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
					Check your draft before you post.
				</h1>
				<p className="mt-3 max-w-xl text-base text-muted-foreground">
					Review keywords, find an official hashtag, and keep your draft easy to read and search.
				</p>

				<Tabs
					className="mt-8"
					value={mode}
					onValueChange={(value) => {
						setMode(value === "comment" ? "comment" : "post");
						invalidateCheck();
					}}
				>
					<TabsList aria-label="Draft type">
						<TabsTrigger value="post">Post</TabsTrigger>
						<TabsTrigger value="comment">Comment</TabsTrigger>
					</TabsList>
					<TabsContent value={mode}>
						<div className="mt-4 grid gap-4 lg:grid-cols-[3fr_2fr]">
							<section
								className="rounded-lg border border-border bg-card p-5 sm:p-6"
								aria-labelledby="draft-title"
							>
								<h2 id="draft-title" className="mb-3 text-xl font-semibold">
									<label htmlFor="draft">Your draft</label>
								</h2>
								<Textarea
									ref={textarea}
									id="draft"
									className="min-h-52 resize-y text-base"
									placeholder="Paste or write your draft…"
									value={draft}
									onChange={(event) => updateDraft(event.target.value)}
								/>
								{mode === "post" && (
									<div className="mt-5">
										<div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm">
											<label
												htmlFor="tag-filter"
												className="flex items-center gap-1.5 font-semibold"
											>
												<HashIcon size={16} aria-hidden="true" /> Official hashtags
											</label>
											<span className="text-muted-foreground tabular-nums">
												{hashtagCount(draft)} / {profile.hashtags.totalLimit} total
											</span>
										</div>
										<input
											id="tag-filter"
											className="w-full rounded-md border border-input bg-editor px-3 py-2 text-base placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
											placeholder="Find a hashtag"
											value={tagQuery}
											onChange={(event) => setTagQuery(event.target.value)}
										/>
										<div className="mt-2 flex flex-wrap gap-2">
											{shownTags.slice(0, 12).map((tag) => (
												<Button
													key={tag}
													variant="secondary"
													size="sm"
													type="button"
													onClick={() => {
														updateDraft(`${draft}${draft && !/\s$/u.test(draft) ? " " : ""}${tag}`);
														textarea.current?.focus();
													}}
												>
													{tag}
												</Button>
											))}
											{shownTags.length === 0 && (
												<p className="text-sm text-muted-foreground">No matching hashtags.</p>
											)}
										</div>
										{shownTags.length > 12 && (
											<p className="mt-2 text-sm text-muted-foreground">
												Showing 12 of {shownTags.length}. Search to find more.
											</p>
										)}
									</div>
								)}
								<Button
									className="mt-5 w-full"
									size="lg"
									type="button"
									disabled={!canUseDraft}
									onClick={check}
								>
									Check draft
								</Button>
							</section>

							<section
								className="flex min-h-60 flex-col rounded-lg border border-border bg-card p-5 sm:p-6"
								aria-labelledby="review-title"
							>
								<h2 id="review-title" className="mb-3 text-xl font-semibold">
									Review
								</h2>
								{!checked && (
									<p className="text-sm text-muted-foreground">
										{needsCheck
											? "Draft or rules changed. Check the draft again."
											: "Check your draft to see findings here."}
									</p>
								)}
								{checked && findings.length === 0 && (
									<p className="flex items-center gap-2 rounded-md bg-success p-3 text-sm text-success-ink">
										<CheckIcon className="shrink-0" size={18} aria-hidden="true" /> No issues found
										in the published checks.
									</p>
								)}
								{checked && findings.length > 0 && (
									<ul className="space-y-2.5">
										{findings.map((finding) => {
											const source = profile.sources.find((item) => item.id === finding.sourceId);
											const range = finding.range;
											return (
												<li
													key={finding.id}
													className="review-finding flex gap-2.5 rounded-md border p-3 text-sm"
												>
													<TriangleAlertIcon
														className="mt-0.5 shrink-0"
														size={17}
														aria-hidden="true"
													/>
													<div className="min-w-0 space-y-1">
														{range && (
															<button
																type="button"
																className="text-left font-mono break-all underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-ring"
																onClick={() => {
																	textarea.current?.focus();
																	textarea.current?.setSelectionRange(range.start, range.end);
																}}
															>
																{finding.text}
															</button>
														)}
														<p>{finding.message}</p>
														{source?.url && (
															<a
																className="inline-block underline underline-offset-2"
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
								<div className="mt-auto pt-6">
									<Button
										className="w-full"
										variant="outline"
										size="lg"
										type="button"
										disabled={!canUseDraft}
										onClick={copy}
									>
										<ClipboardIcon aria-hidden="true" /> Copy draft
									</Button>
								</div>
							</section>
						</div>
					</TabsContent>
				</Tabs>

				<p
					className={`mt-3 min-h-5 text-sm ${status.error ? "text-destructive" : "text-muted-foreground"}`}
					role="status"
				>
					{status.message}
				</p>
				<footer className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
					{profile === sampleProfile
						? "Sample rules are for trying the checker. Load a group profile to check its rules. "
						: "Group admins make the final moderation decisions. "}
					Drafts and imported rules stay in this browser tab.
				</footer>
			</main>
		</>
	);
}
