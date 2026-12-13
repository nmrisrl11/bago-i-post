import { PostTemplates } from "./post-templates";
import { trackAction } from "@/lib/analytics";
import { DraftCount } from "./draft-count";
import { useTranslation } from "react-i18next";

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
	const { t } = useTranslation();
	const canUseDraft = draft.trim().length > 0;
	return (
		<section aria-labelledby="draft-title" className="min-w-0 p-[min(1rem,5vw)] sm:p-7">
			<Tabs
				className="gap-5"
				value={mode}
				onValueChange={(value) => {
					onModeChange(value === "comment" ? "comment" : "post");
				}}
			>
				<div className="flex flex-wrap items-center justify-between gap-2">
					<h2 id="draft-title" className="text-xl font-semibold tracking-tight">
						<label htmlFor="draft">{t("yourDraft")}</label>
					</h2>
					<TabsList
						aria-label={t("draftType")}
						className="max-w-full flex-wrap group-data-horizontal/tabs:h-auto"
					>
						<TabsTrigger
							value="post"
							className="h-auto min-h-6.5 min-w-0 flex-auto px-3 wrap-anywhere whitespace-normal"
						>
							{t("post")}
						</TabsTrigger>
						<TabsTrigger
							value="comment"
							className="h-auto min-h-6.5 min-w-0 flex-auto px-3 wrap-anywhere whitespace-normal"
						>
							{t("comment")}
						</TabsTrigger>
					</TabsList>
				</div>
				<TabsContent value={mode} tabIndex={-1} className="flex flex-col gap-5">
					<div className="flex flex-col gap-2">
						<div className="rounded-lg border border-input bg-editor focus-within:outline-2 focus-within:outline-offset-1 focus-within:outline-ring">
							<Textarea
								aria-describedby="draft-count"
								ref={textarea}
								id="draft"
								className="max-h-[clamp(11rem,36svh,22rem)] min-h-38 resize-none overflow-y-auto border-0 px-[min(1rem,5vw)] pt-4 pb-0 text-base leading-relaxed wrap-anywhere focus-visible:outline-none sm:min-h-54 lg:@4xl/editor:max-h-[clamp(15rem,100svh-44rem,24rem)]"
								placeholder={t("draftPlaceholder")}
								value={draft}
								onChange={(event) =>
									onDraftChange(
										event.target.value,
										(event.nativeEvent as InputEvent).inputType === "insertFromPaste",
									)
								}
							/>
							<div className="flex flex-wrap items-center justify-end gap-1 py-2 pl-2">
								{mode === "post" && (
									<div className="mr-auto">
										<PostTemplates
											draft={draft}
											onApply={(text) => {
												onApply(text);
												trackAction("template_inserted", mode);
											}}
										/>
									</div>
								)}
								<DraftCount draft={draft} />
							</div>
						</div>
						<DraftTools group={group} draft={draft} mode={mode} onApply={onApply} onUndo={onUndo} />
					</div>
					{mode === "post" && (
						<HashtagPicker
							query={query}
							onQueryChange={onQueryChange}
							hashtags={hashtags}
							draft={draft}
							onInsert={(tag) => {
								trackAction("hashtag_inserted", mode);
								onApply(draft + (draft && !/\s$/u.test(draft) ? " " : "") + tag);
							}}
						/>
					)}
				</TabsContent>
				<Separator />
				<div className="flex flex-wrap items-center justify-end gap-2">
					<p role="status" className="mr-auto text-sm text-muted-foreground max-sm:sr-only">
						{status}
					</p>
					<CopyDraftButton clipboard={clipboard} draft={draft} />
					<Button
						size="lg"
						className="max-[360px]:px-2 max-sm:flex-auto pointer-coarse:min-h-11 max-[360px]:[&_svg]:hidden"
						disabled={!canUseDraft}
						onClick={onCheck}
					>
						<ListChecksIcon aria-hidden="true" />
						{t("checkDraft")}
					</Button>
				</div>
			</Tabs>
		</section>
	);
}
