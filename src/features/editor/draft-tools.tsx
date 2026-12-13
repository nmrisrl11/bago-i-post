import { useState } from "react";
import { EyeIcon, EraserIcon, Undo2Icon, Trash2Icon } from "lucide-react";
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
import { normalizeDraft } from "@/rules/check-draft";
import type { Mode } from "@/rules/profile";

type Props = {
	draft: string;
	mode: Mode;
	onApply: (text: string) => void;
	onUndo?: () => void;
};

export function DraftTools({ draft, mode, onApply, onUndo }: Props) {
	const [normalizing, setNormalizing] = useState(false);
	const normalized = normalizing ? normalizeDraft(draft, mode) : draft;
	return (
		<div className="flex flex-wrap items-center gap-1 text-muted-foreground [&_button]:max-sm:px-1 [&_svg]:max-[400px]:hidden">
			<Dialog>
				<DialogTrigger asChild>
					<Button variant="ghost" size="sm" disabled={!draft.trim()}>
						<EyeIcon aria-hidden="true" />
						Preview
					</Button>
				</DialogTrigger>
				<DialogContent className="sm:max-w-lg">
					<DialogHeader>
						<DialogTitle>{mode === "post" ? "Post" : "Comment"} preview</DialogTitle>
						<DialogDescription>
							Copy draft uses this exact text. Facebook may wrap the lines differently.
						</DialogDescription>
					</DialogHeader>
					<p className="min-w-0 text-base leading-relaxed wrap-anywhere whitespace-pre-wrap">
						{draft}
					</p>
				</DialogContent>
			</Dialog>
			<Dialog open={normalizing} onOpenChange={setNormalizing}>
				<DialogTrigger asChild>
					<Button variant="ghost" size="sm" disabled={!draft.trim()}>
						<EraserIcon aria-hidden="true" />
						Normalize
					</Button>
				</DialogTrigger>
				<DialogContent className="sm:max-w-lg">
					<DialogHeader>
						<DialogTitle>Normalize draft</DialogTitle>
						<DialogDescription>
							{mode === "post"
								? "Trim extra spaces and blank lines and keep the first copy of each hashtag."
								: "Trim extra spaces and blank lines."}{" "}
							Your wording and links stay intact. Applying changes runs the checks again.
						</DialogDescription>
					</DialogHeader>
					{normalized === draft ? (
						<p>Nothing to tidy. Use Check draft to review the group rules.</p>
					) : (
						<p className="min-w-0 rounded-lg border bg-editor p-3 text-base wrap-anywhere whitespace-pre-wrap">
							{normalized}
						</p>
					)}
					<DialogFooter>
						<DialogClose asChild>
							<Button variant="outline">Cancel</Button>
						</DialogClose>
						{normalized !== draft && (
							<DialogClose asChild>
								<Button onClick={() => onApply(normalized)}>Apply changes</Button>
							</DialogClose>
						)}
					</DialogFooter>
				</DialogContent>
			</Dialog>
			<Button variant="ghost" size="sm" disabled={!draft} onClick={() => onApply("")}>
				<Trash2Icon aria-hidden="true" />
				Clear
			</Button>
			{onUndo && (
				<Button variant="outline" size="sm" className="ml-auto" onClick={onUndo}>
					<Undo2Icon aria-hidden="true" />
					Undo
				</Button>
			)}
		</div>
	);
}
