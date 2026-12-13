import { app, appCopy } from "@/data/content";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { useRef, useState } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { ReviewPanel } from "@/features/editor/review-panel";
import { DraftEditor } from "@/features/editor/draft-editor";
import { checkDraft } from "./lib/rules/check-draft";
import { ephProfile as profile } from "./lib/rules/eph";
import type { Mode } from "./lib/rules/profile";

export function App() {
	const [previous, setPrevious] = useState<string | null>(null);
	const [draft, setDraft] = useState("");
	const [query, setQuery] = useState("");
	const [mode, setMode] = useState<Mode>("post");
	const [findings, setFindings] = useState<ReturnType<typeof checkDraft> | null>(null);
	const [needsCheck, setNeedsCheck] = useState(false);
	const [status, announce] = useState("");
	const clipboard = useCopyToClipboard();
	const textarea = useRef<HTMLTextAreaElement>(null);

	function invalidateCheck() {
		clipboard.reset();
		setPrevious(null);
		setNeedsCheck(needsCheck || findings !== null);
		setFindings(null);
		announce("");
	}

	function updateDraft(text: string, pasted = false) {
		setDraft(text);
		invalidateCheck();
		if (pasted && text.trim()) check(text);
		if (!text.trim()) setNeedsCheck(false);
	}

	function applyEdit(text: string, undo = false) {
		clipboard.reset();
		setPrevious(undo ? null : draft);
		setDraft(text);
		setQuery("");
		if (text.trim()) check(text);
		else {
			setFindings(null);
			setNeedsCheck(false);
			announce(appCopy.draftCleared);
		}
		textarea.current?.focus();
	}

	function check(text: string) {
		const result = checkDraft(text, mode, profile);
		setFindings(result);
		setNeedsCheck(false);
		announce(result.length === 0 ? appCopy.cleanResult : appCopy.reviewCount(result.length));
	}

	return (
		<div className="flex min-h-dvh flex-col">
			<AppHeader profile={profile} mode={mode} />
			<main className="workspace mx-2 flex flex-1 flex-col justify-center rounded-[1.75rem] border border-border p-3 sm:mx-3 sm:p-8">
				<div className="mx-auto w-full max-w-6xl">
					<h1 className="sr-only">{app.heading}</h1>
					<div className="grid min-w-0 overflow-clip rounded-2xl border border-border bg-card shadow-sm sm:rounded-3xl lg:grid-cols-[minmax(0,1.9fr)_minmax(19rem,1fr)]">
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
							onCheck={() => check(draft)}
							onApply={applyEdit}
							onUndo={previous === null ? undefined : () => applyEdit(previous, true)}
							status={status}
						/>
						<ReviewPanel
							profile={profile}
							mode={mode}
							findings={findings}
							needsCheck={needsCheck}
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
