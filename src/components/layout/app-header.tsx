import { ThemeSelect } from "@/components/theme-select";
import { Separator } from "@/components/ui/separator";
import { RulesGuide } from "@/features/editor/rules-guide";
import type { Mode, RulesProfile } from "@/rules/profile";

export function AppHeader({ profile, mode }: { profile: RulesProfile; mode: Mode }) {
	return (
		<header>
			<div className="grid grid-cols-[1fr_auto] items-center gap-x-1 gap-y-2 px-4 py-3 sm:gap-x-3 sm:px-6 md:flex">
				<a
					href="#draft"
					className="flex w-fit shrink-0 items-center gap-2 rounded-md whitespace-nowrap focus-visible:outline-2 focus-visible:outline-ring sm:gap-3"
				>
					<img src="/brand/logo.webp" width="40" height="40" alt="" />
					<span className="text-lg font-bold tracking-tight min-[360px]:text-xl sm:text-2xl">
						Bago I-post
					</span>
				</a>
				<Separator orientation="vertical" className="mx-2 hidden md:my-2 md:block" />
				<div className="col-start-1 row-start-2 flex min-w-0 items-center gap-2 text-sm text-muted-foreground md:mr-auto">
					<span className="sr-only">Active rules · </span>
					<strong className="font-medium wrap-anywhere text-foreground">{profile.name}</strong>
				</div>
				<div className="col-start-2 row-start-2 justify-self-end">
					<RulesGuide profile={profile} mode={mode} />
				</div>
				<div className="col-start-2 row-start-1 justify-self-end">
					<ThemeSelect />
				</div>
			</div>
		</header>
	);
}
