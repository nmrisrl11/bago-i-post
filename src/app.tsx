import { useRef, useState } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { ReviewPanel } from "@/features/editor/review-panel";
import { DraftEditor } from "@/features/editor/draft-editor";
import { checkDraft } from "./rules/check-draft";
import { ephProfile as profile } from "./rules/eph";
import type { Mode } from "./rules/profile";

export function App() {
	const [previous, setPrevious] = useState<string | null>(null);
	const [draft, setDraft] = useState("");
	const [query, setQuery] = useState("");
	const [mode, setMode] = useState<Mode>("post");
	const [findings, setFindings] = useState<ReturnType<typeof checkDraft> | null>(null);
	const [needsCheck, setNeedsCheck] = useState(false);
	const [status, setStatus] = useState({ message: "", error: false });
	const textarea = useRef<HTMLTextAreaElement>(null);

	function announce(message: string, error = false) {
		setStatus({ message, error });
	}

	function invalidateCheck() {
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
		setPrevious(undo ? null : draft);
		setDraft(text);
		setQuery("");
		if (text.trim()) check(text);
		else {
			setFindings(null);
			setNeedsCheck(false);
			announce("Draft cleared.");
		}
		textarea.current?.focus();
	}

	function check(text: string) {
		const result = checkDraft(text, mode, profile);
		setFindings(result);
		setNeedsCheck(false);
		announce(
			result.length === 0
				? "No issues found in the published checks."
				: `${result.length} ${result.length === 1 ? "item" : "items"} to review.`,
		);
	}

	async function copy() {
		try {
			await navigator.clipboard.writeText(draft);
			announce("Draft copied.");
		} catch {
			textarea.current?.focus();
			textarea.current?.select();
			announce("Clipboard access was unavailable. Copy the selected draft manually.", true);
		}
	}

	return (
		<div className="flex min-h-dvh flex-col">
			<AppHeader profile={profile} mode={mode} />
			<main className="workspace mx-2 flex flex-1 flex-col justify-center rounded-[1.75rem] border border-border p-3 sm:mx-3 sm:p-8">
				<div className="mx-auto w-full max-w-6xl">
					<h1 className="sr-only">Check your draft before you post.</h1>
					<div className="grid min-w-0 overflow-clip rounded-2xl border border-border bg-card shadow-sm sm:rounded-3xl lg:grid-cols-[minmax(0,1.9fr)_minmax(19rem,1fr)]">
						<DraftEditor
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
							onCopy={copy}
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
			<AppFooter />
		</div>
	);
}
