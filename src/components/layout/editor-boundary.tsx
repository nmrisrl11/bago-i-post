import { RotateCcwIcon } from "lucide-react";
import { Component, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { app } from "@/data/content";

function Recovery({ draft, retry }: { draft: string; retry: () => void }) {
	const { t } = useTranslation();
	return (
		<main className="error-page">
			<div className="error-content">
				<div className="error-brand">
					<img src={app.logo} alt="" width="44" height="44" />
					{app.name}
				</div>
				<h1
					ref={(node) => {
						node?.focus();
					}}
					tabIndex={-1}
				>
					{draft ? t("errors.saved") : t("errors.failed")}
				</h1>
				<p>{draft ? t("errors.recover") : t("errors.resume")}</p>
				{draft && (
					<textarea
						id="recovery-draft"
						readOnly
						aria-label={t("errors.draft")}
						rows={5}
						value={draft}
						onFocus={(e) => e.target.select()}
						className="mb-6 block w-full rounded-xl border border-input bg-background p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
					/>
				)}
				<Button size="lg" onClick={retry}>
					<RotateCcwIcon aria-hidden="true" />
					{t("errors.retry")}
				</Button>
			</div>
		</main>
	);
}
export class EditorBoundary extends Component<{ draft: string; children: ReactNode }> {
	state = { failed: false };
	static getDerivedStateFromError() {
		return { failed: true };
	}
	render() {
		return this.state.failed ? (
			<Recovery draft={this.props.draft} retry={() => this.setState({ failed: false })} />
		) : (
			this.props.children
		);
	}
}
