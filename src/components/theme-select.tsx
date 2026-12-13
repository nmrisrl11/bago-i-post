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
			localStorage.setItem("bago-i-post-theme", theme);
		} catch {
			// The current tab can still use the selected theme.
		}
	}
	return (
		<Select defaultValue={root.dataset.theme ?? "system"} onValueChange={changeTheme}>
			<SelectTrigger aria-label="Theme" className="border-transparent hover:bg-muted">
				<SelectValue />
			</SelectTrigger>
			<SelectContent position="popper" align="end">
				<SelectGroup>
					<SelectItem value="system">
						<MonitorIcon aria-hidden="true" />
						System
					</SelectItem>
					<SelectItem value="light">
						<SunIcon aria-hidden="true" />
						Light
					</SelectItem>
					<SelectItem value="dark">
						<MoonIcon aria-hidden="true" />
						Dark
					</SelectItem>
				</SelectGroup>
			</SelectContent>
		</Select>
	);
}
