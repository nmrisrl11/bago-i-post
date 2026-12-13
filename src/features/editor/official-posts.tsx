import { appCopy, guideLinks } from "@/data/content";
import type { RulesProfile } from "@/lib/rules/profile";
export function OfficialPosts({ profile }: { profile: RulesProfile }) {
	const href = guideLinks[profile.id];
	const label = appCopy.officialPosts(profile.name);
	return (
		<>
			{appCopy.reminder}{" "}
			{href ? (
				<a
					className="rounded-sm underline decoration-muted-foreground/50 underline-offset-3 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
					href={href}
					target="_blank"
					rel="noopener noreferrer"
				>
					{label}
					<span className="sr-only">{appCopy.newTab}</span>
				</a>
			) : (
				label
			)}{" "}
			{appCopy.beforeSharing}
		</>
	);
}
