import type { BeforeSend } from "@vercel/analytics/react";
import { app, paths } from "../data/content";
import type { Mode } from "./rules/profile";

export const filterPageview: BeforeSend = (event) => {
	if (event.type !== "pageview") return null;
	const url = new URL(event.url, app.origin);
	const path = Object.values(paths).find(
		(path) => url.pathname === path || url.pathname + "/" === path,
	);
	if (!path || url.origin !== new URL(app.origin).origin) return null;
	return { type: "pageview", url: new URL(path, app.origin).href };
};

const actions = [
	"draft_check_requested",
	"paste_check_requested",
	"draft_copied",
	"manual_copy_offered",
	"rules_opened",
	"preview_opened",
	"normalization_applied",
	"template_inserted",
	"hashtag_inserted",
	"qr_download_requested",
] as const;

// Only fixed action names and editor modes cross this boundary.
export function trackAction(event: (typeof actions)[number], mode?: Mode) {
	try {
		const key = import.meta.env.VITE_POSTHOG_KEY?.trim();
		const region = import.meta.env.VITE_POSTHOG_REGION?.trim() || "us";
		if (
			!import.meta.env.PROD ||
			!key?.startsWith("phc_") ||
			(region !== "us" && region !== "eu") ||
			location.origin !== new URL(app.origin).origin ||
			!actions.includes(event) ||
			(mode !== undefined && mode !== "post" && mode !== "comment")
		)
			return;

		const language = Object.entries(paths).find(
			([, path]) => location.pathname === path || location.pathname + "/" === path,
		)?.[0];
		const browser = navigator as Navigator & { globalPrivacyControl?: boolean };
		if (!language || !browser.onLine || browser.globalPrivacyControl || browser.doNotTrack === "1")
			return;

		void fetch(`https://${region}.i.posthog.com/i/v0/e/`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				api_key: key,
				event,
				distinct_id: crypto.randomUUID(),
				properties: {
					app: app.slug,
					language,
					mode,
					$process_person_profile: false,
					$geoip_disable: true,
				},
			}),
			credentials: "omit",
			referrerPolicy: "no-referrer",
			redirect: "error",
			keepalive: true,
		}).catch(() => {});
	} catch {
		// A blocked browser API must never interrupt editing or copying.
	}
}
