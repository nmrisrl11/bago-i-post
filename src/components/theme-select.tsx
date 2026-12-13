export function ThemeSelect() {
	const root = document.documentElement;

	return (
		<label className="flex items-center gap-2 text-sm text-muted-foreground">
			<span className="max-sm:sr-only">Theme</span>
			<select
				className="min-h-9 rounded-lg border border-input bg-card px-2 text-base font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm"
				defaultValue={root.dataset.theme ?? "system"}
				onChange={(event) => {
					const theme = event.currentTarget.value;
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
				}}
			>
				<option value="system">System</option>
				<option value="light">Light</option>
				<option value="dark">Dark</option>
			</select>
		</label>
	);
}
