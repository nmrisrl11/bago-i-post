import { defineConfig, devices } from "@playwright/test";

const url = "http://127.0.0.1:4173";
export default defineConfig({
	forbidOnly: !!process.env.CI,
	workers: process.env.CI ? 2 : undefined,
	testDir: "./tests/e2e",
	use: { baseURL: url },
	projects: [
		{ name: "desktop", use: { ...devices["Desktop Chrome"] } },
		{ name: "mobile", use: { ...devices["Pixel 7"] } },
	],
	webServer: {
		command: "npm run preview -- --host 127.0.0.1 --port 4173 --strictPort",
		url,
		reuseExistingServer: !process.env.CI,
	},
});
