import { memo } from "react";
import { QrDialog } from "@/features/qr/qr-dialog";
import { LanguageSelect } from "@/components/language-select";
import { ThemeSelect } from "@/components/theme-select";
import { app } from "@/data/content";
import { RulesGuide } from "@/features/editor/rules-guide";
import type { Mode, RulesProfile } from "@/lib/rules/profile";

export const AppHeader = memo(function AppHeader({
	profile,
	mode,
}: {
	profile: RulesProfile;
	mode: Mode;
}) {
	return (
		<header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-1 px-3 py-2 max-[359px]:px-1.5 sm:px-6 sm:py-3 xl:px-0">
			<a
				href="#draft"
				className="flex w-fit shrink-0 items-center gap-2 rounded-md whitespace-nowrap focus-visible:outline-2 focus-visible:outline-ring max-[359px]:gap-1 sm:gap-3"
			>
				<img
					src={app.logo}
					className="rounded-[23%] outline-1 -outline-offset-1 outline-foreground/15 max-[359px]:size-7"
					width="40"
					height="40"
					alt=""
				/>
				<span className="text-base font-bold tracking-tight min-[360px]:text-xl sm:text-2xl">
					{app.name}
				</span>
			</a>
			<div className="flex max-w-full flex-wrap items-center gap-1 max-[389px]:gap-0 sm:gap-2 max-[389px]:[&>button]:w-10 max-[389px]:[&>button]:max-w-1/4 max-[389px]:[&>button>svg:last-child]:hidden">
				<RulesGuide profile={profile} mode={mode} />
				<QrDialog />
				<LanguageSelect />
				<ThemeSelect />
			</div>
		</header>
	);
});
