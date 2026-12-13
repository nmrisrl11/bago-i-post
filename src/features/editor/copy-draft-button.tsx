import { useRef } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { appCopy } from "@/data/content";
import type { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";

export type ClipboardActions = ReturnType<typeof useCopyToClipboard>;
export function CopyDraftButton({
	draft,
	clipboard,
}: {
	draft: string;
	clipboard: ClipboardActions;
}) {
	const { state, copy, reset } = clipboard;
	const trigger = useRef<HTMLButtonElement>(null);
	const field = useRef<HTMLTextAreaElement>(null);
	const copied = state === "copied";
	const pending = state === "pending";
	const Icon = copied ? CheckIcon : CopyIcon;
	function selectText() {
		field.current?.focus({ preventScroll: true });
		field.current?.select();
	}
	return (
		<>
			<Button
				ref={trigger}
				size="lg"
				variant="ghost"
				className="w-28 font-medium text-muted-foreground max-[360px]:w-24 max-[360px]:px-1 pointer-coarse:min-h-11 max-[360px]:[&_svg]:hidden"
				disabled={!draft.trim()}
				aria-disabled={pending}
				aria-busy={pending}
				onClick={() => copy(draft)}
			>
				<Icon aria-hidden="true" />
				{pending ? appCopy.copyPending : copied ? appCopy.copied : appCopy.copyDraft}
			</Button>
			<span aria-live="polite" className="sr-only">
				{copied ? appCopy.draftCopied : ""}
			</span>
			<Dialog
				open={state === "blocked"}
				onOpenChange={(open) => {
					if (!open) reset();
				}}
			>
				<DialogContent
					className="grid-cols-[minmax(0,1fr)] rounded-2xl sm:max-w-lg"
					onOpenAutoFocus={(event) => {
						event.preventDefault();
						selectText();
					}}
					onCloseAutoFocus={(event) => {
						event.preventDefault();
						trigger.current?.focus({ preventScroll: true });
					}}
				>
					<DialogHeader className="gap-2 pr-7">
						<DialogTitle className="text-xl font-semibold tracking-tight">
							{appCopy.manualTitle}
						</DialogTitle>
						<DialogDescription>
							<span className="block text-destructive">{appCopy.copyFailure}</span>
							<span className="pointer-coarse:hidden">{appCopy.copyKeys}</span>
							<span className="hidden pointer-coarse:block">{appCopy.copyTouch}</span>
						</DialogDescription>
					</DialogHeader>
					<Textarea
						ref={field}
						readOnly
						value={draft}
						aria-label={appCopy.manualLabel}
						className="field-sizing-content max-h-[clamp(6rem,32dvh,15rem)] min-h-28 resize-none bg-editor p-3 text-base leading-relaxed select-text"
					/>
					<DialogFooter className="flex-row flex-wrap justify-end border-border [&_button]:min-h-11">
						<Button variant="outline" onClick={selectText}>
							{appCopy.selectAll}
						</Button>
						<DialogClose asChild>
							<Button>{appCopy.backToDraft}</Button>
						</DialogClose>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</>
	);
}
