import { useRef, useState, type ChangeEvent } from "react";
import { BookOpenIcon, UploadIcon } from "lucide-react";
import { ThemeSelect } from "@/components/theme-select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

import { profileSchema, type RulesProfile } from "@/rules/profile";

type HeaderProps = {
	profileName: string;
	onLoad: (profile: RulesProfile) => void;
};
export function AppHeader({ profileName, onLoad }: HeaderProps) {
	const fileInput = useRef<HTMLInputElement>(null);
	const [feedback, setFeedback] = useState({ message: "", error: false });
	function reportImport(message: string, error = false) {
		setFeedback({ message, error });
	}

	async function importProfile(event: ChangeEvent<HTMLInputElement>) {
		const input = event.currentTarget;
		const file = input.files?.[0];
		input.value = "";
		if (!file) return;
		try {
			if (file.size > 250_000) {
				reportImport("Choose a rules file smaller than 250 KB.", true);
				return;
			}
			const result = profileSchema.safeParse(JSON.parse(await file.text()));
			if (!result.success) {
				const issue = result.error.issues[0];
				const field = issue.path.join(".");
				reportImport(
					field ? `Rules file · ${field}. ${issue.message}` : `Rules file · ${issue.message}`,
					true,
				);
				return;
			}
			onLoad(result.data);
			reportImport(`Loaded ${result.data.name}.`);
		} catch {
			reportImport("Could not read that rules file. Choose a valid JSON file.", true);
		}
	}

	return (
		<header>
			<div className="grid grid-cols-[1fr_auto] items-center gap-x-1 gap-y-2 px-4 py-3 sm:gap-x-3 sm:px-6 md:flex">
				<a
					href="#draft"
					className="flex w-fit shrink-0 items-center gap-2 rounded-md whitespace-nowrap focus-visible:outline-2 focus-visible:outline-ring sm:gap-3"
				>
					<img src="/brand/logo.webp" width="40" height="40" alt="" />
					<span className="text-lg font-bold tracking-tight min-[360px]:text-xl sm:text-2xl">
						Bago I-post
					</span>
				</a>
				<Separator orientation="vertical" className="mx-2 hidden md:my-2 md:block" />
				<div className="col-start-1 row-start-2 flex min-w-0 items-center gap-2 text-sm text-muted-foreground md:mr-auto">
					<BookOpenIcon className="size-4 shrink-0" aria-hidden="true" />
					<span className="sr-only">Active rules · </span>
					<strong className="font-medium wrap-anywhere text-foreground">{profileName}</strong>
				</div>
				<Input
					ref={fileInput}
					type="file"
					accept=".json,application/json"
					className="hidden"
					aria-label="Rules file"
					onChange={importProfile}
				/>
				<Button
					variant="outline"
					className="col-start-2 row-start-2 justify-self-end"
					onClick={() => fileInput.current?.click()}
				>
					<UploadIcon aria-hidden="true" data-icon="inline-start" />
					Load rules
				</Button>
				<div className="col-start-2 row-start-1 justify-self-end">
					<ThemeSelect />
				</div>
			</div>
			<p
				aria-live="polite"
				className={
					feedback.error
						? "px-4 pb-2 text-sm wrap-anywhere text-destructive empty:hidden sm:px-6"
						: "sr-only"
				}
			>
				{feedback.message}
			</p>
		</header>
	);
}
