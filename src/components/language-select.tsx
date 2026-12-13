import { LanguagesIcon } from "lucide-react";
import { currentLanguage, changeLanguage } from "@/i18n";
import { languages } from "@/data/content";
import { useTranslation } from "react-i18next";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export function LanguageSelect() {
	const { t } = useTranslation();
	const language = currentLanguage();
	return (
		<Select value={language} onValueChange={changeLanguage}>
			<SelectTrigger
				aria-label={t("language")}
				title={languages[language]}
				className="min-h-9 w-11 justify-center gap-1 border-transparent px-1 hover:bg-muted aria-expanded:bg-muted max-sm:*:data-[slot=select-value]:sr-only sm:w-28 sm:justify-between sm:px-2 pointer-coarse:min-h-11"
			>
				<LanguagesIcon aria-hidden="true" />
				<SelectValue />
			</SelectTrigger>
			<SelectContent position="popper" align="end" collisionPadding={8} sideOffset={6}>
				<SelectGroup>
					{Object.entries(languages).map(([code, label]) => (
						<SelectItem key={code} value={code} className="pointer-coarse:min-h-11">
							<span lang={code}>{label}</span>
						</SelectItem>
					))}
				</SelectGroup>
			</SelectContent>
		</Select>
	);
}
