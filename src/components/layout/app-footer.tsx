import {
	CircleHelpIcon,
	LockKeyholeIcon,
	ClipboardIcon,
	MonitorIcon,
	FileTextIcon,
	type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";

type Detail = { title: string; description: string; icon?: LucideIcon };

const privacy: Detail[] = [
	{
		icon: FileTextIcon,
		title: "Your draft stays in this tab",
		description: "Checks run in your browser. Reloading or closing this tab clears the draft.",
	},
	{
		icon: ClipboardIcon,
		title: "You control the clipboard",
		description:
			"Only Copy draft writes to your clipboard. Clearing the editor won’t erase a copy you’ve already made.",
	},
	{
		icon: MonitorIcon,
		title: "Your theme is remembered",
		description: "The app saves only your theme preference in this browser.",
	},
];
const steps: Detail[] = [
	{
		title: "Write or paste",
		description:
			"Choose Post or Comment. Paste to check automatically, or type and select Check draft.",
	},
	{
		title: "Review the matches",
		description: "Select a match to find it. Rephrase flagged terms and remove links.",
	},
	{
		title: "Choose hashtags for posts",
		description:
			"Use up to three tags, including one relevant official tag. Skip this for comments.",
	},
	{
		title: "Check again and copy",
		description: "Preview your text, then select Copy draft and paste it into Facebook.",
	},
];

function FooterDialog({
	title,
	description,
	icon: Icon,
	items,
}: {
	title: string;
	description: string;
	icon: LucideIcon;
	items: Detail[];
}) {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="ghost">
					<Icon aria-hidden="true" />
					{title}
				</Button>
			</DialogTrigger>
			<DialogContent className="gap-4 rounded-2xl p-4 sm:max-w-md sm:gap-5 sm:p-6">
				<DialogHeader className="gap-1.5 pr-5">
					<DialogTitle className="text-xl font-semibold tracking-tight">{title}</DialogTitle>
					<DialogDescription>{description}</DialogDescription>
				</DialogHeader>
				<ol className="flex flex-col gap-4 sm:gap-5">
					{items.map(({ icon: ItemIcon, title: heading, description: body }, index) => (
						<li key={heading} className="flex gap-3">
							<span
								aria-hidden="true"
								className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-sm font-semibold tabular-nums"
							>
								{ItemIcon ? <ItemIcon className="size-4" /> : index + 1}
							</span>
							<div className="space-y-1">
								<h3 className="font-semibold">{heading}</h3>
								<p className="leading-5 text-muted-foreground sm:leading-relaxed">{body}</p>
							</div>
						</li>
					))}
				</ol>
			</DialogContent>
		</Dialog>
	);
}

export function AppFooter() {
	return (
		<footer className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-sm text-muted-foreground sm:px-6">
			<p className="hidden sm:block">Check muna, then post.</p>
			<div className="flex w-full items-center justify-between gap-2 sm:w-auto">
				<FooterDialog
					title="Privacy"
					description="Bago I-post never uploads your draft or publishes it to Facebook."
					icon={LockKeyholeIcon}
					items={privacy}
				/>
				<FooterDialog
					title="How it works"
					description="El PatronHUB checks are built in. Open View rules to browse the full lists."
					icon={CircleHelpIcon}
					items={steps}
				/>
			</div>
		</footer>
	);
}
