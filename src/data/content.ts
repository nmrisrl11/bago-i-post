import en from "./locales/en.json" with { type: "json" };
import fil from "./locales/fil.json" with { type: "json" };

const name = "Bago I-post";
const slogan = "Check first. Post with confidence.";

export const locales = { en, fil } satisfies Record<string, typeof en>;

export const paths = { en: "/", fil: "/fil/" } satisfies Record<Language, string>;

export function pageMeta(language: Language) {
	const meta = locales[language].meta;
	return { ...meta, title: name + " — " + meta.title };
}

export type Language = keyof typeof locales;

export const languages = { en: "English", fil: "Filipino" } satisfies Record<Language, string>;

export const app = {
	slug: "bago-i-post",
	name,
	...pageMeta("en"),
	slogan,
	origin: "https://bago-i-post.vercel.app/",
	repository: "https://github.com/nmrisrl11/bago-i-post",
	googleVerification: "wiH5cVCaWj7CVP8HtnVAvwJdvIz6EP0dWlZj1M1GQBY",
	socialImage: "/brand/og-image.jpg",
	socialAlt:
		name +
		" — " +
		slogan +
		" Check your Facebook group draft for flagged words, links and hashtags.",
	logo: "/brand/logo.webp?v=2",
	favicon: { light: "/favicon.svg?v=2", dark: "/favicon-dark.svg" },
	themeKey: "bago-i-post-theme",
};

export const guideLinks: Record<string, string | undefined> = {
	"el-patronhub": "https://www.facebook.com/groups/831630898682730/learning_content",
};

export const manifest = {
	name: app.name,
	short_name: app.name,
	description: app.description,
	icons: [
		{ src: "icons/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
		{ src: "icons/icon-512.png?v=2", sizes: "512x512", type: "image/png" },
		{
			src: "icons/icon-maskable-512.png?v=2",
			sizes: "512x512",
			type: "image/png",
			purpose: "maskable",
		},
	],
	display: "standalone",
	id: "/",
	start_url: "/",
	scope: "/",
	lang: "en",
	dir: "ltr",
	categories: ["productivity", "utilities"],
	background_color: "#FAFAFA",
	theme_color: "#0A0A0A",
};

export const topicHints: Record<string, string[]> = {
	ask: ["question", "tanong", "paano", "how"],
	help: ["tulong", "stuck", "nahihirapan"],
	request: ["recommendation", "looking", "hinahanap", "mungkahi"],
	photography: ["photo", "photos", "larawan", "camera"],
	movies: ["movie", "pelikula"],
	books: ["book", "libro"],
	tipsandtricks: ["tips", "tip"],
	tutorial: ["steps", "hakbang"],
};
