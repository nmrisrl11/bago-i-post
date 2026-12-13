import { UsersIcon, UserRoundIcon } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { hashtagMatches } from "@/lib/rules/check-draft";
import type { Mode } from "@/lib/rules/profile";

function PreviewText({ draft }: { draft: string }) {
	const parts: ReactNode[] = [];
	let start = 0;
	for (const match of hashtagMatches(draft)) {
		const index = match.index!;
		parts.push(
			draft.slice(start, index),
			<span key={index} className="font-semibold text-preview-tag">
				{match[0]}
			</span>,
		);
		start = index + match[0].length;
	}
	return (
		<p dir="auto" className="text-base leading-snug wrap-anywhere whitespace-pre-wrap">
			{parts}
			{draft.slice(start)}
		</p>
	);
}

export function DraftPreview({ draft, mode, group }: { draft: string; mode: Mode; group: string }) {
	const { t } = useTranslation();
	const avatar = (
		<span
			aria-hidden="true"
			className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground"
		>
			<UserRoundIcon className="size-5" />
		</span>
	);
	return (
		<div
			role="region"
			aria-label={t("preview")}
			tabIndex={0}
			className="max-h-[50dvh] overflow-y-auto overscroll-contain rounded-xl border border-border bg-card p-3 shadow-sm focus-visible:outline-2 focus-visible:outline-ring sm:p-4"
		>
			{mode === "post" ? (
				<article className="flex flex-col gap-3">
					<div className="flex items-center gap-3">
						<div className="relative flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted">
							<UsersIcon aria-hidden="true" className="size-6 text-muted-foreground" />
							<UserRoundIcon
								aria-hidden="true"
								className="absolute -right-1 -bottom-1 size-5 rounded-full bg-secondary p-0.5 ring-2 ring-card"
							/>
						</div>
						<div className="min-w-0 wrap-anywhere">
							<div className="text-base font-semibold">{group}</div>
							<div className="text-xs text-muted-foreground">
								{t("you")} · {t("justNow")}
							</div>
						</div>
					</div>
					<PreviewText draft={draft} />
				</article>
			) : (
				<article className="flex items-start gap-2">
					{avatar}
					<div className="min-w-0">
						<div className="rounded-2xl bg-muted px-3 py-2">
							<div className="font-semibold">{t("you")}</div>
							<PreviewText draft={draft} />
						</div>
						<div className="mt-1 ml-3 text-xs text-muted-foreground">{t("justNow")}</div>
					</div>
				</article>
			)}
		</div>
	);
}
