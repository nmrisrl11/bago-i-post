import { appCopy } from "@/data/content";
import type { RefObject } from "react";
import { ClipboardIcon, ListChecksIcon } from "lucide-react";
import { HashtagPicker } from "@/features/editor/hashtag-picker";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { DraftTools } from "./draft-tools";
import type { Mode, RulesProfile } from "@/lib/rules/profile";

type EditorProps = {
	group: string;
	textarea: RefObject<HTMLTextAreaElement | null>;
	draft: string;
	mode: Mode;
	hashtags: RulesProfile["hashtags"];
	query: string;
	onQueryChange: (value: string) => void;
	onModeChange: (mode: Mode) => void;
	onDraftChange: (text: string, pasted: boolean) => void;
	onApply: (text: string) => void;
	onUndo?: () => void;
	onCopy: () => void;
	onCheck: () => void;
	status: { message: string; error: boolean };
};

export function DraftEditor({
	group,
	textarea,
	draft,
	mode,
	hashtags,
	query,
	onQueryChange,
	onModeChange,
	onDraftChange,
	onApply,
	onUndo,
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
						<label htmlFor="draft">{appCopy.yourDraft}</label>
					</h2>
					<TabsList aria-label={appCopy.draftType}>
						<TabsTrigger value="post" className="px-3">
							{appCopy.post}
						</TabsTrigger>
						<TabsTrigger value="comment" className="px-3">
							{appCopy.comment}
						</TabsTrigger>
					</TabsList>
				</div>
				<TabsContent value={mode} tabIndex={-1} className="flex flex-col gap-5">
					<div className="flex flex-col gap-2">
						<Textarea
							ref={textarea}
							id="draft"
							className="min-h-48 resize-none p-4 text-base leading-relaxed sm:min-h-64"
							placeholder={appCopy.draftPlaceholder}
							value={draft}
							onChange={(event) =>
								onDraftChange(
									event.target.value,
									(event.nativeEvent as InputEvent).inputType === "insertFromPaste",
								)
							}
						/>
						<div className="flex flex-wrap items-center justify-between gap-1">
							<DraftTools
								group={group}
								draft={draft}
								mode={mode}
								onApply={onApply}
								onUndo={onUndo}
							/>
							<p
								className={
									status.error
										? "text-sm wrap-anywhere text-destructive empty:sr-only"
										: "text-sm wrap-anywhere text-muted-foreground empty:sr-only"
								}
								role="status"
							>
								{status.message}
							</p>
						</div>
					</div>
					{mode === "post" && (
						<HashtagPicker
							query={query}
							onQueryChange={onQueryChange}
							hashtags={hashtags}
							draft={draft}
							onInsert={(tag) => {
								onApply(draft + (draft && !/\s$/u.test(draft) ? " " : "") + tag);
							}}
						/>
					)}
				</TabsContent>
				<Separator />
				<div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:justify-end [&_button]:max-sm:px-1 [&_svg]:max-[360px]:hidden">
					<Button variant="outline" size="lg" disabled={!canUseDraft} onClick={onCopy}>
						<ClipboardIcon aria-hidden="true" />
						{appCopy.copyDraft}
					</Button>
					<Button size="lg" disabled={!canUseDraft} onClick={onCheck}>
						<ListChecksIcon aria-hidden="true" />
						{appCopy.checkDraft}
					</Button>
				</div>
			</Tabs>
		</section>
	);
}
