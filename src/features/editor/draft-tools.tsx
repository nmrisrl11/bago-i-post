import { useTranslation } from "react-i18next";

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
import { trackAction } from "@/lib/analytics";

type Props = {
	group: string;
	draft: string;
	mode: Mode;
	onApply: (text: string) => void;
	onUndo?: () => void;
};

const dialogStyle = "grid-cols-[minmax(0,1fr)] rounded-2xl sm:max-w-lg";
const footerStyle =
	"flex-row flex-wrap justify-end border-border [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal pointer-coarse:[&_button]:min-h-11";
function NormalizeContent({ draft, mode, onApply }: Pick<Props, "draft" | "mode" | "onApply">) {
	const { t } = useTranslation();
	const { cleaned, removedTags, spacingChanged } = planNormalization(draft, mode);
	const changed = cleaned !== draft;
	return (
		<>
			<DialogHeader className="gap-1 pr-8">
				<DialogTitle className="text-xl font-semibold tracking-tight">
					{t("normalizeDraft")}
				</DialogTitle>
				<DialogDescription>
					{changed
						? t("normalizeHint")
						: mode === "post"
							? t("unchangedPost")
							: t("unchangedComment")}
				</DialogDescription>
			</DialogHeader>
			{changed && (
				<>
					<ul className="flex flex-col gap-1.5 [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0">
						{spacingChanged && (
							<li className="flex gap-2">
								<CheckIcon aria-hidden="true" />
								{t("spacing")}
							</li>
						)}
						{removedTags > 0 && (
							<li className="flex gap-2">
								<CheckIcon aria-hidden="true" />
								<span>
									{t("duplicates", { count: removedTags })}.{" "}
									<span className="text-muted-foreground">{t("keepFirst")}</span>
								</span>
							</li>
						)}
					</ul>
					<Tabs defaultValue="after" className="min-w-0 gap-3">
						<TabsList
							aria-label={t("compare")}
							className="w-full flex-wrap group-data-horizontal/tabs:h-auto"
						>
							<TabsTrigger
								value="before"
								className="h-auto min-h-8.5 min-w-0 flex-auto wrap-anywhere whitespace-normal"
							>
								{t("before")}
							</TabsTrigger>
							<TabsTrigger
								value="after"
								className="h-auto min-h-8.5 min-w-0 flex-auto wrap-anywhere whitespace-normal"
							>
								{t("after")}
							</TabsTrigger>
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
					<Button variant="outline">{changed ? t("cancel") : t("backToDraft")}</Button>
				</DialogClose>
				{changed && (
					<DialogClose asChild>
						<Button
							onClick={() => {
								onApply(cleaned);
								trackAction("normalization_applied", mode);
							}}
						>
							{t("applyChanges")}
						</Button>
					</DialogClose>
				)}
			</DialogFooter>
		</>
	);
}
export function DraftTools({ draft, mode, group, onApply, onUndo }: Props) {
	const { t } = useTranslation();
	return (
		<div className="flex flex-wrap items-center gap-1 text-muted-foreground [&_button]:max-sm:px-1 pointer-coarse:[&_button]:min-h-11 [&_svg]:max-[400px]:hidden">
			<Dialog
				onOpenChange={(open) => {
					if (open) trackAction("preview_opened", mode);
				}}
			>
				<DialogTrigger asChild>
					<Button variant="ghost" size="sm" disabled={!draft.trim()}>
						<EyeIcon aria-hidden="true" />
						{t("preview")}
					</Button>
				</DialogTrigger>
				<DialogContent className={dialogStyle}>
					<DialogHeader className="gap-1 pr-8">
						<DialogTitle className="text-xl font-semibold tracking-tight">
							{t("previewTitle", { context: mode })}
						</DialogTitle>
						<DialogDescription>{t("previewHint")}</DialogDescription>
					</DialogHeader>
					<DraftPreview draft={draft} group={group} mode={mode} />
					<DialogFooter className={footerStyle}>
						<DialogClose asChild>
							<Button>{t("backToDraft")}</Button>
						</DialogClose>
					</DialogFooter>
				</DialogContent>
			</Dialog>
			<Dialog>
				<DialogTrigger asChild>
					<Button variant="ghost" size="sm" disabled={!draft.trim()}>
						<EraserIcon aria-hidden="true" />
						{t("normalize")}
					</Button>
				</DialogTrigger>
				<DialogContent className={dialogStyle}>
					<NormalizeContent draft={draft} mode={mode} onApply={onApply} />
				</DialogContent>
			</Dialog>
			<Button variant="ghost" size="sm" disabled={!draft} onClick={() => onApply("")}>
				<Trash2Icon aria-hidden="true" />
				{t("clear")}
			</Button>
			{onUndo && (
				<Button variant="outline" size="sm" className="ml-auto" onClick={onUndo}>
					<Undo2Icon aria-hidden="true" />
					{t("undo")}
				</Button>
			)}
		</div>
	);
}
