import { useTranslation } from "react-i18next";

import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { useMemo, useRef, useState } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { ReviewPanel } from "@/features/editor/review-panel";
import { DraftEditor } from "@/features/editor/draft-editor";
import { checkDraft } from "./lib/rules/check-draft";
import { trackAction } from "./lib/analytics";
import type { Mode, RulesProfile } from "./lib/rules/profile";
import { EditorBoundary } from "./components/layout/editor-boundary";

declare const __BUILTIN_PROFILE__: RulesProfile;
const profile = __BUILTIN_PROFILE__;

export function App() {
	const [draft, setDraft] = useState("");
	const [mode, setMode] = useState<Mode>("post");
	return (
		<EditorBoundary draft={draft}>
			<Editor draft={draft} setDraft={setDraft} mode={mode} setMode={setMode} />
		</EditorBoundary>
	);
}

function Editor({
	draft,
	setDraft,
	mode,
	setMode,
}: {
	draft: string;
	setDraft: (value: string) => void;
	mode: Mode;
	setMode: (value: Mode) => void;
}) {
	const [previous, setPrevious] = useState<string | null>(null);
	const [query, setQuery] = useState("");

	const { t } = useTranslation();
	const [review, setReview] = useState<"idle" | "checked" | "stale" | "cleared">("idle");
	const findings = useMemo(
		() => (review === "checked" ? checkDraft(draft, mode, profile) : null),
		[review, draft, mode],
	);
	const status = findings
		? findings.length
			? t("reviewCount", { count: findings.length })
			: t("cleanResult")
		: review === "cleared"
			? t("draftCleared")
			: "";
	const clipboard = useCopyToClipboard((state) =>
		trackAction(state === "copied" ? "draft_copied" : "manual_copy_offered", mode),
	);
	const textarea = useRef<HTMLTextAreaElement>(null);

	function invalidateCheck() {
		clipboard.reset();
		setPrevious(null);
		setReview(review === "checked" || review === "stale" ? "stale" : "idle");
	}

	function updateDraft(text: string, pasted = false) {
		setDraft(text);
		invalidateCheck();
		if (!text.trim()) setReview("idle");
		else if (pasted) {
			setReview("checked");
			trackAction("paste_check_requested", mode);
		}
	}

	function applyEdit(text: string, undo = false) {
		clipboard.reset();
		setPrevious(undo ? null : draft);
		setDraft(text);
		setQuery("");
		setReview(text.trim() ? "checked" : "cleared");
		textarea.current?.focus();
	}

	return (
		<div className="app-shell flex min-h-dvh flex-col">
			<AppHeader profile={profile} mode={mode} />
			<main className="workspace mx-[min(0.5rem,2.5vw)] flex flex-1 flex-col justify-center rounded-[1.75rem] border border-border p-[min(0.75rem,3.75vw)] sm:mx-3 sm:p-8">
				<div className="@container/editor mx-auto w-full max-w-6xl">
					<h1 className="sr-only">{t("meta.heading")}</h1>
					<div className="grid min-w-0 overflow-clip rounded-2xl border border-border bg-card shadow-sm sm:rounded-3xl lg:@4xl/editor:grid-cols-[minmax(0,1.9fr)_minmax(19rem,1fr)]">
						<DraftEditor
							clipboard={clipboard}
							group={profile.name}
							textarea={textarea}
							draft={draft}
							mode={mode}
							hashtags={profile.hashtags}
							query={query}
							onQueryChange={setQuery}
							onDraftChange={updateDraft}
							onModeChange={(next) => {
								setMode(next);
								invalidateCheck();
							}}
							onCheck={() => {
								setReview("checked");
								trackAction("draft_check_requested", mode);
							}}
							onApply={applyEdit}
							onUndo={previous === null ? undefined : () => applyEdit(previous, true)}
							status={status}
						/>
						<ReviewPanel
							draft={draft}
							profile={profile}
							mode={mode}
							findings={findings}
							needsCheck={review === "stale"}
							onReplace={(start, end, replacement) =>
								applyEdit(draft.slice(0, start) + replacement + draft.slice(end))
							}
							onSelect={(start, end) => {
								textarea.current?.focus();
								textarea.current?.setSelectionRange(start, end);
							}}
						/>
					</div>
				</div>
			</main>
			<AppFooter group={profile.name} />
		</div>
	);
}
