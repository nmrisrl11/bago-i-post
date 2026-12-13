import { useTranslation } from "react-i18next";

import { app } from "@/data/content";
import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export function ThemeSelect() {
	const { t } = useTranslation();
	const root = document.documentElement;
	function changeTheme(theme: string) {
		if (theme === "system") {
			delete root.dataset.theme;
		} else {
			root.dataset.theme = theme;
		}
		document
			.querySelector('meta[name="color-scheme"]')
			?.setAttribute("content", theme === "system" ? "light dark" : theme);

		try {
			localStorage.setItem(app.themeKey, theme);
		} catch {
			// The current tab can still use the selected theme.
		}
	}
	return (
		<Select defaultValue={root.dataset.theme ?? "system"} onValueChange={changeTheme}>
			<SelectTrigger
				aria-label={t("theme")}
				className="min-h-9 w-11 justify-center gap-1 border-transparent px-1 hover:bg-muted aria-expanded:bg-muted *:data-[slot=select-value]:shrink-0 sm:w-32 sm:justify-between sm:px-2 pointer-coarse:min-h-11 [&_[data-slot=select-value]>span]:max-sm:sr-only"
			>
				<SelectValue />
			</SelectTrigger>
			<SelectContent position="popper" align="end" collisionPadding={8} sideOffset={6}>
				<SelectGroup className="[&_[role=option]:focus-visible]:outline-none">
					<SelectItem value="system">
						<MonitorIcon aria-hidden="true" />
						<span>{t("system")}</span>
					</SelectItem>
					<SelectItem value="light">
						<SunIcon aria-hidden="true" />
						<span>{t("light")}</span>
					</SelectItem>
					<SelectItem value="dark">
						<MoonIcon aria-hidden="true" />
						<span>{t("dark")}</span>
					</SelectItem>
				</SelectGroup>
			</SelectContent>
		</Select>
	);
}
