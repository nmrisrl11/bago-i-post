import { LanguageSelect } from "@/components/language-select";
import { ThemeSelect } from "@/components/theme-select";
import { app } from "@/data/content";
import { RulesGuide } from "@/features/editor/rules-guide";
import type { Mode, RulesProfile } from "@/lib/rules/profile";

export function AppHeader({ profile, mode }: { profile: RulesProfile; mode: Mode }) {
	return (
		<header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-1 px-3 py-2 max-[359px]:px-2 sm:px-6 sm:py-3 xl:px-0">
			<a
				href="#draft"
				className="flex w-fit shrink-0 items-center gap-2 rounded-md whitespace-nowrap focus-visible:outline-2 focus-visible:outline-ring sm:gap-3"
			>
				<img
					src={app.logo}
					className="rounded-[23%] outline-1 -outline-offset-1 outline-foreground/15 max-[359px]:size-8"
					width="40"
					height="40"
					alt=""
				/>
				<span className="text-lg font-bold tracking-tight min-[360px]:text-xl sm:text-2xl">
					{app.name}
				</span>
			</a>
			<div className="flex items-center gap-1 max-[359px]:gap-0.5 sm:gap-2">
				<RulesGuide profile={profile} mode={mode} />
				<LanguageSelect />
				<ThemeSelect />
			</div>
		</header>
	);
}
