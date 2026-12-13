import { useTranslation } from "react-i18next";

import { guideLinks } from "@/data/content";
import type { RulesProfile } from "@/lib/rules/profile";
export function OfficialPosts({ profile }: { profile: RulesProfile }) {
	const { t } = useTranslation();
	const href = guideLinks[profile.id];
	const label = t("officialPosts", { group: profile.name });
	return (
		<>
			{t("reminder")}{" "}
			{href ? (
				<a
					className="rounded-sm underline decoration-muted-foreground/50 underline-offset-3 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
					href={href}
					target="_blank"
					rel="noopener noreferrer"
				>
					{label}
					<span className="sr-only">{t("newTab")}</span>
				</a>
			) : (
				label
			)}{" "}
			{t("beforeSharing")}
		</>
	);
}
