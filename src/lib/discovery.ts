import { errorStyle } from "./missing-page.ts";
import { app, manifest, paths, locales, pageMeta, type Language } from "../data/content.ts";
import { pageHead } from "./page-head.ts";
export const discoveryFiles = [
	{
		fileName: "site.webmanifest",
		type: "application/manifest+json",
		source: JSON.stringify(manifest),
	},
	{
		fileName: "robots.txt",
		type: "text/plain",
		source: `User-agent: *
Allow: /

Sitemap: ${app.origin}sitemap.xml
`,
	},
	{
		fileName: "sitemap.xml",
		type: "application/xml",
		source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.values(paths)
	.map((path) => "<url><loc>" + new URL(path, app.origin).href + "</loc></url>")
	.join("\n")}
</urlset>
`,
	},
	{
		fileName: "llms.txt",
		type: "text/plain",
		source: `# ${app.name}

> ${app.description}

${locales.en.privacy[0].description} ${locales.en.help.privacyDescription.replace("{{name}}", app.name)}

- [${app.title}](${app.origin})
- [${pageMeta("fil").title}](${new URL(paths.fil, app.origin).href})
`,
	},
];
function escape(value: string) {
	return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
}
export function localizeHtml(html: string, language: Language) {
	const { title, canonical, tags, schema } = pageHead(language);
	const values: Record<string, string> = {
		language,
		title,
		canonical,
		name: app.name,
		themeKey: app.themeKey,
		logo: app.logo,
		home: paths[language],
		loadHint: locales[language].errors.hint,
		loadError: locales[language].errors.load,
		retry: locales[language].errors.retry,
		faviconLight: app.favicon.light,
		faviconDark: app.favicon.dark,
	};
	const head = [
		errorStyle,
		...Object.entries(tags).map(
			([key, value]) =>
				`<meta ${key.startsWith("og:") ? "property" : "name"}="${key}" content="${escape(value)}" />`,
		),
		...Object.entries({ ...paths, "x-default": paths.en }).map(
			([lang, path]) =>
				`<link rel="alternate" hreflang="${lang}" href="${new URL(path, app.origin).href}" />`,
		),
		`<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>`,
	];
	return html
		.replace(/\{\{(\w+)\}\}/g, (_, key: string) => escape(values[key]))
		.replace("<!-- localized-head -->", () => head.join("\n"));
}
