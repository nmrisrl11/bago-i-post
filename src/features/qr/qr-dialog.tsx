import { lazy, Suspense } from "react";
import { QrCodeIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogDescription,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";

const Designer = lazy(() => import("./designer").catch(() => ({ default: LoadError })));
function LoadError() {
	const { t } = useTranslation();
	return <p role="alert">{t("qr.loadError")}</p>;
}
export function QrDialog() {
	const { t } = useTranslation();
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button
					variant="ghost"
					className="min-h-9 max-md:w-11 max-md:px-0 pointer-coarse:min-h-11"
					title={t("qr.open")}
				>
					<QrCodeIcon aria-hidden="true" />
					<span className="max-md:sr-only">{t("qr.open")}</span>
				</Button>
			</DialogTrigger>
			<DialogContent className="@container/qr h-[min(43rem,calc(var(--safe-height)-2rem))] grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(8rem,1fr)] gap-0 overflow-y-auto rounded-2xl p-0 max-sm:h-[calc(var(--safe-height)-1rem)] max-sm:max-h-[calc(var(--safe-height)-1rem)] max-sm:max-w-[calc(100%-2*var(--safe-side)-1rem)] sm:max-w-4xl">
				<DialogHeader className="gap-1 border-b border-border py-3 pr-12 pl-4 sm:py-5 sm:pl-6">
					<DialogTitle className="text-xl font-semibold tracking-tight">
						{t("qr.create")}
					</DialogTitle>
					<DialogDescription className="text-xs sm:text-sm [@media(max-height:480px)]:sr-only">
						{t("qr.about")}
					</DialogDescription>
				</DialogHeader>
				<Suspense
					fallback={
						<p className="m-auto text-muted-foreground" role="status">
							{t("qr.loading")}
						</p>
					}
				>
					<Designer />
				</Suspense>
			</DialogContent>
		</Dialog>
	);
}
