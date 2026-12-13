import { appCopy } from "@/data/content";
import type { RefObject } from "react";
import { ListChecksIcon } from "lucide-react";
import { HashtagPicker } from "@/features/editor/hashtag-picker";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { CopyDraftButton, type ClipboardActions } from "./copy-draft-button";
import { DraftTools } from "./draft-tools";
import type { Mode, RulesProfile } from "@/lib/rules/profile";

type EditorProps = {
	clipboard: ClipboardActions;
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
	onCheck: () => void;
	status: string;
};

export function DraftEditor({
	clipboard,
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
						<DraftTools group={group} draft={draft} mode={mode} onApply={onApply} onUndo={onUndo} />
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
				<div className="flex items-center justify-end gap-2">
					<p role="status" className="mr-auto text-sm text-muted-foreground max-sm:sr-only">
						{status}
					</p>
					<CopyDraftButton clipboard={clipboard} draft={draft} />
					<Button
						size="lg"
						className="max-[360px]:px-2 max-sm:flex-1 pointer-coarse:min-h-11 max-[360px]:[&_svg]:hidden"
						disabled={!canUseDraft}
						onClick={onCheck}
					>
						<ListChecksIcon aria-hidden="true" />
						{appCopy.checkDraft}
					</Button>
				</div>
			</Tabs>
		</section>
	);
}
