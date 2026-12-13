import type { RefObject } from "react";
import { ClipboardIcon, ListChecksIcon } from "lucide-react";
import { HashtagPicker } from "@/features/editor/hashtag-picker";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { hashtagCount } from "@/rules/check-draft";
import type { Mode, RulesProfile } from "@/rules/profile";

type EditorProps = {
	textarea: RefObject<HTMLTextAreaElement | null>;
	draft: string;
	mode: Mode;
	hashtags: RulesProfile["hashtags"];
	query: string;
	onQueryChange: (value: string) => void;
	onModeChange: (mode: Mode) => void;
	onDraftChange: (text: string) => void;
	onCopy: () => void;
	onCheck: () => void;
	status: { message: string; error: boolean };
};

export function DraftEditor({
	textarea,
	draft,
	mode,
	hashtags,
	query,
	onQueryChange,
	onModeChange,
	onDraftChange,
	onCopy,
	onCheck,
	status,
}: EditorProps) {
	const canUseDraft = draft.trim().length > 0;
	return (
		<section aria-labelledby="draft-title" className="min-w-0 p-4 sm:p-7">
			<Tabs
				className="gap-5"
				value={mode}
				onValueChange={(value) => {
					onModeChange(value === "comment" ? "comment" : "post");
				}}
			>
				<div className="flex flex-wrap items-center justify-between gap-2">
					<h2 id="draft-title" className="text-xl font-semibold tracking-tight">
						<label htmlFor="draft">Your draft</label>
					</h2>
					<TabsList aria-label="Draft type">
						<TabsTrigger value="post" className="px-3">
							Post
						</TabsTrigger>
						<TabsTrigger value="comment" className="px-3">
							Comment
						</TabsTrigger>
					</TabsList>
				</div>
				<TabsContent value={mode} tabIndex={-1} className="flex flex-col gap-5">
					<Textarea
						ref={textarea}
						id="draft"
						className="field-sizing-fixed min-h-48 resize-y p-4 text-base leading-relaxed sm:min-h-64"
						placeholder="Paste or write your draft…"
						value={draft}
						onChange={(event) => onDraftChange(event.target.value)}
					/>
					{mode === "post" && (
						<HashtagPicker
							query={query}
							onQueryChange={onQueryChange}
							hashtags={hashtags}
							count={hashtagCount(draft)}
							onInsert={(tag) => {
								onDraftChange(draft + (draft && !/\s$/u.test(draft) ? " " : "") + tag);
								textarea.current?.focus();
							}}
						/>
					)}
				</TabsContent>
				<Separator />
				<div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
					<p
						className={
							status.error
								? "text-sm wrap-anywhere text-destructive max-sm:empty:sr-only"
								: "text-sm wrap-anywhere text-muted-foreground max-sm:empty:sr-only"
						}
						role="status"
					>
						{status.message}
					</p>
					<div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:justify-end [&_button]:max-sm:px-1 [&_svg]:max-[360px]:hidden">
						<Button variant="outline" size="lg" disabled={!canUseDraft} onClick={onCopy}>
							<ClipboardIcon aria-hidden="true" />
							Copy draft
						</Button>
						<Button size="lg" disabled={!canUseDraft} onClick={onCheck}>
							<ListChecksIcon aria-hidden="true" />
							Check draft
						</Button>
					</div>
				</div>
			</Tabs>
		</section>
	);
}
