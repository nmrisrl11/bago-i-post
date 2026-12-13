import { memo } from "react";
import { Presence, presenceEnabled } from "@/features/presence/presence";
import { useTranslation } from "react-i18next";
import type { ReactNode } from "react";
import { MessageCheck } from "@/components/brand/message-check";
import {
	ExternalLinkIcon,
	ChartNoAxesColumnIcon,
	InfoIcon,
	UsersIcon,
	BookOpenIcon,
	ListChecksIcon,
	CodeXmlIcon,
	CircleHelpIcon,
	LockKeyholeIcon,
	ClipboardIcon,
	MonitorIcon,
	FileTextIcon,
	type LucideIcon,
} from "lucide-react";
import { app } from "@/data/content";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";

function FooterDialog({
	title,
	children,
	heading = title,
	icons,
	description,
	icon: Icon,
	items,
}: {
	title: string;
	children?: ReactNode;
	heading?: ReactNode;
	icons?: LucideIcon[];
	description: string;
	icon: LucideIcon;
	items: { title: string; description: string }[];
}) {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="ghost" className="min-h-10 px-2 pointer-coarse:min-h-11">
					<Icon className="max-[359px]:hidden" aria-hidden="true" />
					{title}
				</Button>
			</DialogTrigger>
			<DialogContent className="gap-4 rounded-2xl p-4 sm:max-w-md sm:gap-5 sm:p-6">
				<DialogHeader className="gap-1.5 pr-5">
					<DialogTitle className="text-xl font-semibold tracking-tight">{heading}</DialogTitle>
					<DialogDescription>{description}</DialogDescription>
				</DialogHeader>
				<ol className="flex flex-col gap-4 sm:gap-5">
					{items.map(({ title: heading, description: body }, index) => {
						const ItemIcon = icons?.[index];
						return (
							<li key={heading} className="flex gap-3">
								<span
									aria-hidden="true"
									className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-sm font-semibold tabular-nums"
								>
									{ItemIcon ? <ItemIcon className="size-4" /> : index + 1}
								</span>
								<div className="flex min-w-0 flex-col gap-1">
									<h3 className="font-semibold">{heading}</h3>
									<p className="leading-5 text-muted-foreground sm:leading-relaxed">{body}</p>
								</div>
							</li>
						);
					})}
				</ol>
				{children}
			</DialogContent>
		</Dialog>
	);
}

export const AppFooter = memo(function AppFooter({ group }: { group: string }) {
	const { t } = useTranslation();
	const about = t("about", { returnObjects: true });
	const help = t("help", { returnObjects: true, group });
	const steps = t("steps", { returnObjects: true });
	const privacy = t("privacy", { returnObjects: true });
	return (
		<footer className="mx-auto flex w-full max-w-6xl flex-col-reverse flex-wrap items-center justify-between gap-1 px-2 py-2 text-sm text-muted-foreground sm:flex-row sm:px-6 xl:px-0">
			<div className="flex flex-wrap items-center justify-center gap-2">
				<p>{app.slogan}</p>
				{presenceEnabled && <Presence />}
			</div>
			<div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
				<FooterDialog
					{...about}
					heading={
						<span className="flex items-center gap-2">
							<MessageCheck className="size-8 shrink-0 dark:invert" />
							<span className="text-balance">{about.heading}</span>
						</span>
					}
					icon={InfoIcon}
					icons={[BookOpenIcon, ListChecksIcon, CodeXmlIcon]}
				>
					<Button asChild variant="outline" className="h-auto min-h-11 whitespace-normal">
						<a href={app.repository} target="_blank" rel="noopener noreferrer">
							{t("repository")}
							<span className="sr-only">{t("newTab")}</span>
							<ExternalLinkIcon aria-hidden="true" />
						</a>
					</Button>
				</FooterDialog>
				<FooterDialog
					title={help.title}
					description={help.description}
					icon={CircleHelpIcon}
					items={steps}
				/>
				<FooterDialog
					title={help.privacy}
					description={help.privacyDescription}
					icon={LockKeyholeIcon}
					items={
						presenceEnabled
							? [...privacy, { title: t("presence.title"), description: t("presence.description") }]
							: privacy
					}
					icons={[FileTextIcon, ClipboardIcon, MonitorIcon, ChartNoAxesColumnIcon, UsersIcon]}
				/>
			</div>
		</footer>
	);
});
