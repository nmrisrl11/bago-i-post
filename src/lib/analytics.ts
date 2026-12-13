import type { BeforeSend } from "@vercel/analytics/react";
import { app, paths } from "../data/content";

export const filterPageview: BeforeSend = (event) => {
	if (event.type !== "pageview") return null;
	const url = new URL(event.url, app.origin);
	const path = Object.values(paths).find(
		(path) => url.pathname === path || url.pathname + "/" === path,
	);
	if (!path || url.origin !== new URL(app.origin).origin) return null;
	return { type: "pageview", url: new URL(path, app.origin).href };
};
