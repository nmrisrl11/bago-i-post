import { appCopy } from "@/data/content";
import { DraftPreview } from "./draft-preview";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckIcon, EyeIcon, EraserIcon, Undo2Icon, Trash2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { planNormalization } from "@/lib/rules/check-draft";
import type { Mode } from "@/lib/rules/profile";

type Props = {
	group: string;
	draft: string;
	mode: Mode;
	onApply: (text: string) => void;
	onUndo?: () => void;
};

const dialogStyle = "grid-cols-[minmax(0,1fr)] rounded-2xl sm:max-w-lg";
const footerStyle =
	"flex-row flex-wrap justify-end border-border [&_button]:min-h-10 pointer-coarse:[&_button]:min-h-11";
function NormalizeContent({ draft, mode, onApply }: Pick<Props, "draft" | "mode" | "onApply">) {
	const { cleaned, removedTags, spacingChanged } = planNormalization(draft, mode);
	const changed = cleaned !== draft;
	return (
		<>
			<DialogHeader className="gap-1 pr-8">
				<DialogTitle className="text-xl font-semibold tracking-tight">
					{appCopy.normalizeDraft}
				</DialogTitle>
				<DialogDescription>
					{changed
						? appCopy.normalizeHint
						: mode === "post"
							? appCopy.unchangedPost
							: appCopy.unchangedComment}
				</DialogDescription>
			</DialogHeader>
			{changed && (
				<>
					<ul className="flex flex-col gap-1.5 [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0">
						{spacingChanged && (
							<li className="flex gap-2">
								<CheckIcon aria-hidden="true" />
								{appCopy.spacing}
							</li>
						)}
						{removedTags > 0 && (
							<li className="flex gap-2">
								<CheckIcon aria-hidden="true" />
								<span>
									{appCopy.duplicates(removedTags)}.{" "}
									<span className="text-muted-foreground">{appCopy.keepFirst}</span>
								</span>
							</li>
						)}
					</ul>
					<Tabs defaultValue="after" className="min-w-0 gap-3">
						<TabsList
							aria-label={appCopy.compare}
							className="w-full group-data-horizontal/tabs:h-10"
						>
							<TabsTrigger value="before">{appCopy.before}</TabsTrigger>
							<TabsTrigger value="after">{appCopy.after}</TabsTrigger>
						</TabsList>
						{(["before", "after"] as const).map((version) => (
							<TabsContent
								key={version}
								value={version}
								className="h-[clamp(6rem,100dvh-24rem,14rem)] flex-none overflow-y-auto overscroll-contain rounded-lg border border-input bg-editor p-3 focus-visible:outline-2 focus-visible:outline-ring"
							>
								<p
									dir="auto"
									className="text-base leading-relaxed wrap-anywhere whitespace-pre-wrap"
								>
									{version === "before" ? draft : cleaned}
								</p>
							</TabsContent>
						))}
					</Tabs>
				</>
			)}
			<DialogFooter className={footerStyle}>
				<DialogClose asChild>
					<Button variant="outline">{changed ? appCopy.cancel : appCopy.backToDraft}</Button>
				</DialogClose>
				{changed && (
					<DialogClose asChild>
						<Button onClick={() => onApply(cleaned)}>{appCopy.applyChanges}</Button>
					</DialogClose>
				)}
			</DialogFooter>
		</>
	);
}
export function DraftTools({ draft, mode, group, onApply, onUndo }: Props) {
	return (
		<div className="flex flex-wrap items-center gap-1 text-muted-foreground [&_button]:max-sm:px-1 pointer-coarse:[&_button]:min-h-11 [&_svg]:max-[400px]:hidden">
			<Dialog>
				<DialogTrigger asChild>
					<Button variant="ghost" size="sm" disabled={!draft.trim()}>
						<EyeIcon aria-hidden="true" />
						{appCopy.preview}
					</Button>
				</DialogTrigger>
				<DialogContent className={dialogStyle}>
					<DialogHeader className="gap-1 pr-8">
						<DialogTitle className="text-xl font-semibold tracking-tight">
							{appCopy.previewTitle(mode === "post" ? appCopy.post : appCopy.comment)}
						</DialogTitle>
						<DialogDescription>{appCopy.previewHint}</DialogDescription>
					</DialogHeader>
					<DraftPreview draft={draft} group={group} mode={mode} />
					<DialogFooter className={footerStyle}>
						<DialogClose asChild>
							<Button>{appCopy.backToDraft}</Button>
						</DialogClose>
					</DialogFooter>
				</DialogContent>
			</Dialog>
			<Dialog>
				<DialogTrigger asChild>
					<Button variant="ghost" size="sm" disabled={!draft.trim()}>
						<EraserIcon aria-hidden="true" />
						{appCopy.normalize}
					</Button>
				</DialogTrigger>
				<DialogContent className={dialogStyle}>
					<NormalizeContent draft={draft} mode={mode} onApply={onApply} />
				</DialogContent>
			</Dialog>
			<Button variant="ghost" size="sm" disabled={!draft} onClick={() => onApply("")}>
				<Trash2Icon aria-hidden="true" />
				{appCopy.clear}
			</Button>
			{onUndo && (
				<Button variant="outline" size="sm" className="ml-auto" onClick={onUndo}>
					<Undo2Icon aria-hidden="true" />
					{appCopy.undo}
				</Button>
			)}
		</div>
	);
}
