import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import { app, locales, paths, type Language } from "./data/content";
import { pageHead } from "./lib/page-head";

declare module "i18next" {
	interface CustomTypeOptions {
		resources: { translation: typeof locales.en };
	}
}

export function currentLanguage(): Language {
	return i18n.resolvedLanguage === "fil" ? "fil" : "en";
}

function updateHead() {
	const language = currentLanguage();
	const { title, canonical, tags, schema } = pageHead(language);
	document.documentElement.lang = language;
	document.title = title;
	document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonical);
	for (const [key, value] of Object.entries(tags)) {
		document
			.querySelector(`meta[name="${key}"],meta[property="${key}"]`)
			?.setAttribute("content", value);
	}
	const json = document.querySelector('script[type="application/ld+json"]');
	if (json) json.textContent = JSON.stringify(schema);
}

void i18n
	.use(LanguageDetector)
	.use(initReactI18next)
	.init({
		resources: { en: { translation: locales.en }, fil: { translation: locales.fil } },
		supportedLngs: Object.keys(locales),
		fallbackLng: "en",
		load: "languageOnly",
		detection: { order: ["path"], caches: [] },
		interpolation: { escapeValue: false, defaultVariables: { name: app.name } },
	});
i18n.on("languageChanged", updateHead);
export function changeLanguage(value: string) {
	if ((value !== "en" && value !== "fil") || value === currentLanguage()) return;
	history.pushState(null, "", paths[value] + location.hash);
	void i18n.changeLanguage(value);
}
window.addEventListener("popstate", () => void i18n.changeLanguage());
