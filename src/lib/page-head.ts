import { app, paths, pageMeta, type Language } from "../data/content.ts";

export function pageHead(language: Language) {
	const { title, description, keywords } = pageMeta(language);
	const canonical = new URL(paths[language], app.origin).href;
	const image = new URL(app.socialImage, app.origin).href;
	const tags: Record<string, string> = {
		description,
		"google-site-verification": app.googleVerification,
		keywords: keywords.join(", "),
		"og:title": title,
		"og:description": description,
		"og:url": canonical,
		"og:locale": language === "fil" ? "fil_PH" : "en_PH",
		"og:image": image,
		"og:image:alt": app.socialAlt,
		"twitter:title": title,
		"twitter:description": description,
		"twitter:image": image,
		"twitter:image:alt": app.socialAlt,
	};
	const schema = {
		"@context": "https://schema.org",
		"@type": "WebApplication",
		name: app.name,
		url: canonical,
		description,
		image,
		applicationCategory: "UtilitiesApplication",
		operatingSystem: "Any",
		inLanguage: language,
	};
	return { title, canonical, tags, schema };
}
