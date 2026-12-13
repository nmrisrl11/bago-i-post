import { CircleHelpIcon, LockKeyholeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";

export function AppFooter() {
	return (
		<footer className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-sm text-muted-foreground sm:px-6">
			<p className="hidden sm:block">Check muna, then post.</p>
			<div className="flex w-full items-center justify-between gap-2 sm:w-auto">
				<Dialog>
					<DialogTrigger asChild>
						<Button variant="ghost">
							<LockKeyholeIcon aria-hidden="true" />
							Privacy
						</Button>
					</DialogTrigger>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>Private to this tab</DialogTitle>
							<DialogDescription>
								Your draft and imported rules stay in memory. Reloading or closing this tab clears
								them. Only your theme preference is saved locally.
							</DialogDescription>
						</DialogHeader>
						<p>
							Copy draft writes the text to your clipboard. You choose where to paste and publish
							it.
						</p>
					</DialogContent>
				</Dialog>
				<Dialog>
					<DialogTrigger asChild>
						<Button variant="ghost">
							<CircleHelpIcon aria-hidden="true" />
							How it works
						</Button>
					</DialogTrigger>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>How it works</DialogTitle>
							<DialogDescription>
								Try the sample or use Load rules to open a group JSON file up to 250 KB.
							</DialogDescription>
						</DialogHeader>
						<ol className="flex list-decimal flex-col gap-2 pl-5">
							<li>Choose Post or Comment and paste your draft.</li>
							<li>Select Check draft. Choose a matched term to find it in your text.</li>
							<li>Edit, check again, then copy your draft to Facebook.</li>
						</ol>
						<p>
							Review attachments and tag relevance yourself. Group admins make the final moderation
							decisions.
						</p>
					</DialogContent>
				</Dialog>
			</div>
		</footer>
	);
}
