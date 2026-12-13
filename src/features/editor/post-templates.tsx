import { useTranslation } from "react-i18next";
import {
	CircleHelpIcon,
	LightbulbIcon,
	MessagesSquareIcon,
	ChevronRightIcon,
	LayoutTemplateIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogDescription,
	DialogTitle,
	DialogTrigger,
	DialogClose,
} from "@/components/ui/dialog";

const icons = [CircleHelpIcon, LightbulbIcon, MessagesSquareIcon];
export function PostTemplates({
	draft,
	onApply,
}: {
	draft: string;
	onApply: (text: string) => void;
}) {
	const { t } = useTranslation();
	const templates = t("templates", { returnObjects: true });
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button
					size="sm"
					variant="ghost"
					className="h-9 gap-1 px-1.5 text-xs text-muted-foreground pointer-coarse:min-h-11"
				>
					<LayoutTemplateIcon aria-hidden="true" />
					{t("templateButton")}
				</Button>
			</DialogTrigger>
			<DialogContent className="grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-lg">
				<DialogHeader className="gap-1.5 border-b border-border py-5 pr-12 pl-5 sm:pl-6">
					<DialogTitle className="text-xl font-semibold tracking-tight">
						{t("templateTitle")}
					</DialogTitle>
					<DialogDescription>{draft ? t("appendHint") : t("startHint")}</DialogDescription>
				</DialogHeader>
				<div className="min-h-0 overflow-y-auto p-2">
					{templates.map(({ label, body }, index) => {
						const Icon = icons[index];
						return (
							<DialogClose asChild key={label}>
								<Button
									variant="ghost"
									className="h-auto w-full justify-start gap-3 rounded-xl px-3 py-4 text-left whitespace-normal sm:px-4"
									onClick={() => onApply(draft ? draft + "\n\n" + body : body)}
								>
									<span className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-card shadow-xs">
										<Icon className="size-5" aria-hidden="true" />
									</span>
									<span className="grid min-w-0 flex-1 gap-1">
										<span className="text-base tracking-tight">{label}</span>
										<span className="text-sm font-normal text-muted-foreground">
											{body.split("\n\n").join(" · ")}
										</span>
									</span>
									<ChevronRightIcon className="text-muted-foreground" aria-hidden="true" />
								</Button>
							</DialogClose>
						);
					})}
				</div>
			</DialogContent>
		</Dialog>
	);
}
