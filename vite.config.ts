import { app, manifest } from "./src/data/content.ts";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const manifestSource = JSON.stringify(manifest);
const metadata: Record<string, string> = {
	title: app.title,
	description: app.description,
	keywords: app.keywords.join(", "),
	themeKey: app.themeKey,
	faviconLight: app.favicon.light,
	faviconDark: app.favicon.dark,
};
export default defineConfig({
	plugins: [
		react(),
		{
			name: "app-content",
			transformIndexHtml(html) {
				return html.replace(/\{\{(\w+)\}\}/g, (_, key: string) =>
					metadata[key].replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;"),
				);
			},
			configureServer(server) {
				server.middlewares.use("/site.webmanifest", (_req, res) => {
					res.setHeader("Content-Type", "application/manifest+json");
					res.end(manifestSource);
				});
			},
			generateBundle() {
				this.emitFile({ type: "asset", fileName: "site.webmanifest", source: manifestSource });
			},
		},
		tailwindcss(),
		{
			name: "bago-i-post-license",
			apply: "build",
			generateBundle() {
				this.emitFile({
					type: "asset",
					fileName: "licenses/bago-i-post.txt",
					source: readFileSync(new URL("./LICENSE", import.meta.url), "utf8"),
				});
			},
		},
	],
	build: { license: { fileName: "licenses/dependencies.md" } },
	resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
