import { defineConfig, devices } from "@playwright/test";
const baseURL = "http://127.0.0.1:5178";
export default defineConfig({
	forbidOnly: !!process.env.CI,
	testDir: "./tests/presence",
	workers: 1,
	outputDir: "temp/presence-results",
	use: { ...devices["Desktop Chrome"], baseURL },
	webServer: [
		{
			command:
				"wrangler dev --local --ip 127.0.0.1 --port 8788 --inspector-port 9231 --var ROOM_LIMIT:20 --var ALLOWED_ORIGINS:http://127.0.0.1:5178",
			url: "http://127.0.0.1:8788/health",
			env: { WRANGLER_SEND_METRICS: "false" },
			reuseExistingServer: false,
		},
		{
			command:
				"npm run dev:web -- --host 127.0.0.1 --mode presence --port 5178 --strictPort --bypass-lock",
			url: baseURL,
			env: { VITE_PRESENCE_PORT: "8788" },
			reuseExistingServer: false,
		},
	],
});
