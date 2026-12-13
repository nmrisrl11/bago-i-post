import { useEffect, useRef } from "react";
import { ImagePlusIcon, Trash2Icon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { useFileName } from "@/hooks/use-file-name";
import { cn } from "@/lib/utils";

export function LogoField({
	file,
	logo,
	onChange,
}: {
	file: File | null;
	logo: ImageBitmap | null | undefined;
	onChange: (file: File | null) => void;
}) {
	const { t } = useTranslation();
	const name = useFileName(file);
	const picker = useRef<HTMLInputElement>(null);
	const thumbnail = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		if (!logo) return;
		const side = Math.min(logo.width, logo.height);
		thumbnail.current
			?.getContext("2d")
			?.drawImage(
				logo,
				(logo.width - side) / 2,
				(logo.height - side) / 2,
				side,
				side,
				0,
				0,
				96,
				96,
			);
	}, [logo]);
	return (
		<div
			className={cn(
				"flex min-w-0 items-center rounded-xl border border-input bg-editor",
				file ? "gap-1 pr-2" : "border-dashed",
			)}
		>
			<label
				className={cn(
					"relative flex min-w-0 flex-1 cursor-pointer items-center rounded-xl px-3 hover:bg-muted has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-ring",
					file ? "gap-3 py-3" : "flex-col gap-2 py-6 text-center",
				)}
			>
				{logo ? (
					<canvas
						ref={thumbnail}
						width={96}
						height={96}
						aria-hidden="true"
						className="size-11 shrink-0 rounded-lg bg-white ring-1 ring-border"
					/>
				) : (
					<ImagePlusIcon aria-hidden="true" className="size-6 shrink-0 text-muted-foreground" />
				)}
				<span className="grid min-w-0 gap-1">
					<span className={cn("font-semibold", file && "truncate")} title={file?.name}>
						{file ? name : t("qr.addLogo")}
					</span>
					<span className="text-xs text-muted-foreground">
						{file ? t("qr.replace") : t("qr.logo")}
					</span>
				</span>
				<input
					id="qr-logo"
					ref={picker}
					type="file"
					className="absolute inset-0 size-full cursor-pointer opacity-0"
					aria-label={file ? t("qr.replace") : t("qr.addLogo")}
					accept="image/png,image/jpeg,image/webp"
					onChange={(event) => {
						const selected = event.target.files?.[0];
						if (selected) onChange(selected);
						event.target.value = "";
					}}
				/>
			</label>
			{file && (
				<Button
					variant="ghost"
					size="icon"
					title={t("qr.remove")}
					aria-label={t("qr.remove")}
					className="size-10 text-muted-foreground hover:text-destructive pointer-coarse:size-11"
					onClick={() => {
						onChange(null);
						picker.current?.focus();
					}}
				>
					<Trash2Icon aria-hidden="true" />
				</Button>
			)}
		</div>
	);
}
