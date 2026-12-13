import { useRef, useState } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { ReviewPanel } from "@/features/editor/review-panel";
import { DraftEditor } from "@/features/editor/draft-editor";
import { checkDraft } from "./rules/check-draft";
import { sampleProfile, type Mode, type RulesProfile } from "./rules/profile";

export function App() {
	const [draft, setDraft] = useState("");
	const [query, setQuery] = useState("");
	const [mode, setMode] = useState<Mode>("post");
	const [profile, setProfile] = useState<RulesProfile>(sampleProfile);
	const [findings, setFindings] = useState<ReturnType<typeof checkDraft> | null>(null);
	const [needsCheck, setNeedsCheck] = useState(false);
	const [status, setStatus] = useState({ message: "", error: false });
	const textarea = useRef<HTMLTextAreaElement>(null);

	function announce(message: string, error = false) {
		setStatus({ message, error });
	}

	function invalidateCheck() {
		setNeedsCheck(needsCheck || findings !== null);
		setFindings(null);
		announce("");
	}

	function updateDraft(text: string) {
		setDraft(text);
		invalidateCheck();
	}

	function check() {
		const result = checkDraft(draft, mode, profile);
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
			<AppHeader
				profileName={profile.name}
				onLoad={(next) => {
					setProfile(next);
					setQuery("");
					invalidateCheck();
				}}
			/>
			<main className="workspace mx-2 flex flex-1 flex-col justify-center rounded-2xl border border-border px-3 py-6 sm:mx-3 sm:px-8 sm:py-10">
				<div className="mx-auto w-full max-w-6xl">
					<h1 className="sr-only">Check your draft before you post.</h1>
					<div className="grid min-w-0 overflow-clip rounded-xl border border-border bg-card shadow-sm lg:grid-cols-[minmax(0,1.9fr)_minmax(19rem,1fr)]">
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
							onCheck={check}
							status={status}
						/>
						<ReviewPanel
							profile={profile}
							mode={mode}
							findings={findings}
							needsCheck={needsCheck}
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
