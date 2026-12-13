import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [
		react(),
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
