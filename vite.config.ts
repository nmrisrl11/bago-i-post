import { localizeHtml, discoveryFiles } from "./src/lib/discovery.ts";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [
		react(),
		{
			name: "app-content",
			transformIndexHtml: {
				order: "post",
				handler(html, ctx) {
					if (ctx.bundle) return html;
					return localizeHtml(
						html,
						ctx.originalUrl?.split("?")[0].match(/^\/fil\/?$/) ? "fil" : "en",
					);
				},
			},
			configureServer(server) {
				for (const file of discoveryFiles)
					server.middlewares.use("/" + file.fileName, (_req, res) => {
						res.setHeader("Content-Type", file.type + "; charset=utf-8");
						res.end(file.source);
					});
			},
			generateBundle: {
				order: "post",
				handler(_, bundle) {
					// Localize both pages after Vite resolves the font preload URL.
					const index = bundle["index.html"];
					if (index?.type !== "asset") this.error("Missing index.html");
					const html = String(index.source);
					index.source = localizeHtml(html, "en");
					this.emitFile({
						type: "asset",
						fileName: "fil/index.html",
						source: localizeHtml(html, "fil"),
					});
					for (const { fileName, source } of discoveryFiles)
						this.emitFile({ type: "asset", fileName, source });
				},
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
