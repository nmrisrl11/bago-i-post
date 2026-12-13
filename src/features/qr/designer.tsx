import { trackAction } from "@/lib/analytics";
import { LogoField } from "./logo-field";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { CheckIcon, DownloadIcon, QrCodeIcon, RotateCcwIcon, ScanLineIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { defaults, dimensions, widths, inkColors } from "./render";
import { useCard } from "./use-card";
import { useLogo } from "./use-logo";
const panel = "min-h-0 overflow-y-auto overscroll-contain px-4 pt-1 pb-5 @lg/qr:px-6";
export default function Designer() {
	const { t } = useTranslation();
	const [text, setText] = useState("");
	const [title, setTitle] = useState("");
	const [caption, setCaption] = useState("");
	const [design, setDesign] = useState(defaults);
	const [file, setFile] = useState<File | null>(null);
	const logo = useLogo(file);
	const card = useMemo(
		() => ({ text: file && !logo ? "" : text, title, caption, design, logo: logo ?? null }),
		[text, title, caption, design, logo, file],
	);
	const { preview, painted, result } = useCard(card);
	const status =
		file && logo === null ? "badLogo" : !text.trim() ? "empty" : (result?.status ?? "checking");
	const error = ["badLogo", "unreadable", "tooLong", "failed"].includes(status);
	const { width, height } = dimensions(card);
	const showPreview = painted && !!text.trim();
	function slider(
		key: "size" | "radius" | "round" | "titleSize" | "captionSize",
		min: number,
		max: number,
	) {
		const font = key === "titleSize" || key === "captionSize";
		return (
			<label className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 text-sm">
				<span className="text-muted-foreground">{t(`qr.${key}`)}</span>
				<span className="min-w-14 rounded-md bg-muted px-2 py-1 text-center text-xs font-medium tabular-nums">
					{design[key]}
					{font ? " px" : "%"}
				</span>
				<input
					className="col-span-2 h-7 w-full cursor-pointer accent-foreground focus-visible:outline-2 focus-visible:outline-ring"
					id={`qr-${key}`}
					type="range"
					aria-label={t(`qr.${key}`)}
					min={min}
					max={max}
					value={design[key]}
					onChange={(event) => setDesign({ ...design, [key]: event.target.valueAsNumber })}
				/>
			</label>
		);
	}
	return (
		<div className="grid min-h-0 grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(14rem,1fr)_auto] overflow-y-auto @lg/qr:grid-cols-[1.08fr_1fr] @lg/qr:grid-rows-[minmax(0,1fr)_auto] @lg/qr:[@media(max-height:480px)]:grid-rows-[minmax(20rem,1fr)_auto]">
			<Tabs
				defaultValue="content"
				className="row-start-2 min-h-0 min-w-0 gap-4 pt-4 @lg/qr:row-start-1 @lg/qr:gap-5 @lg/qr:pt-6 [@media(max-height:480px)]:min-h-48"
			>
				<TabsList
					className="mx-4 w-auto shrink-0 flex-wrap group-data-horizontal/tabs:h-auto @lg/qr:mx-6"
					aria-label={t("qr.settings")}
				>
					{(["content", "style", "logoTab"] as const).map((key) => (
						<TabsTrigger
							key={key}
							value={key}
							className="h-auto min-h-8 flex-auto text-sm whitespace-normal"
						>
							{t(`qr.${key}`)}
						</TabsTrigger>
					))}
				</TabsList>
				<TabsContent value="content" className={panel}>
					<div className="grid gap-4">
						<label className="grid gap-2 font-semibold">
							{t("qr.payload")}
							<Textarea
								id="qr-payload"
								className="max-h-32 min-h-18 resize-none bg-editor font-normal wrap-anywhere"
								autoCapitalize="off"
								spellCheck={false}
								placeholder={t("qr.placeholder")}
								value={text}
								onChange={(e) => setText(e.target.value)}
							/>
						</label>
						<div className="grid gap-2">
							<label className="grid gap-2 font-semibold">
								{t("qr.title")}
								<Input
									id="qr-title"
									className="h-10 bg-editor font-normal"
									placeholder={t("qr.optional")}
									maxLength={32}
									value={title}
									onChange={(e) => setTitle(e.target.value)}
								/>
							</label>
							{slider("titleSize", 32, 80)}
						</div>
						<div className="grid gap-2">
							<label className="grid gap-2 font-semibold">
								{t("qr.caption")}
								<Input
									id="qr-caption"
									className="h-10 bg-editor font-normal"
									placeholder={t("qr.optional")}
									maxLength={54}
									value={caption}
									onChange={(e) => setCaption(e.target.value)}
								/>
							</label>
							{slider("captionSize", 24, 60)}
						</div>
					</div>
				</TabsContent>
				<TabsContent value="style" className={panel}>
					<div className="grid gap-5">
						<div className="grid gap-2">
							<div className="flex flex-wrap items-center justify-between gap-2">
								<h3 className="font-semibold">{t("qr.appearance")}</h3>
								<Button
									variant="ghost"
									size="sm"
									className="h-auto min-h-9 max-w-full px-2 whitespace-normal text-muted-foreground pointer-coarse:min-h-11"
									disabled={design.ink === defaults.ink && design.round === defaults.round}
									onClick={() => setDesign({ ...design, ink: defaults.ink, round: defaults.round })}
								>
									<RotateCcwIcon aria-hidden="true" />
									{t("qr.reset")}
								</Button>
							</div>
							<div className="grid gap-3 rounded-xl border border-border bg-editor p-3 @lg/qr:p-4">
								<label className="relative flex cursor-pointer flex-wrap items-center gap-3 rounded-lg has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring">
									<span
										className="size-10 shrink-0 rounded-lg ring-1 ring-input"
										style={{ backgroundColor: design.ink }}
									/>
									<span className="grid min-w-0 gap-0.5">
										<span className="font-medium">{t("qr.ink")}</span>
										<span className="font-mono text-xs text-muted-foreground uppercase">
											{design.ink}
										</span>
									</span>
									<span className="ml-auto text-xs font-semibold underline decoration-muted-foreground/50 underline-offset-4">
										{t("qr.choose")}
									</span>
									<input
										id="qr-ink"
										type="color"
										aria-label={t("qr.ink")}
										className="absolute inset-0 size-full cursor-pointer opacity-0"
										value={design.ink}
										onChange={(e) => setDesign({ ...design, ink: e.target.value })}
									/>
								</label>
								<div
									className="grid grid-cols-3 gap-1 border-t border-border pt-3 @min-[18rem]/qr:grid-cols-6"
									role="group"
									aria-label={t("qr.palette")}
								>
									{inkColors.map((color) => (
										<Button
											variant="ghost"
											key={color}
											aria-label={t("qr.ink") + " " + color}
											aria-pressed={design.ink === color}
											className="h-10 min-w-0 p-0.5 pointer-coarse:min-h-11"
											onClick={() => setDesign({ ...design, ink: color })}
										>
											<span
												className="flex size-full items-center justify-center rounded-md text-white ring-1 ring-input"
												style={{ backgroundColor: color }}
											>
												{design.ink === color && <CheckIcon aria-hidden="true" />}
											</span>
										</Button>
									))}
								</div>
							</div>
						</div>
						{slider("round", 0, 80)}
						<p className="text-sm leading-relaxed text-muted-foreground">{t("qr.contrast")}</p>
					</div>
				</TabsContent>
				<TabsContent value="logoTab" className={panel}>
					<div className="grid min-w-0 gap-4">
						<LogoField file={file} logo={logo} onChange={setFile} />
						{logo && (
							<>
								{slider("size", 8, 21)}
								{slider("radius", 0, 100)}
							</>
						)}
						<p className="leading-relaxed text-muted-foreground">{t("qr.centered")}</p>
					</div>
				</TabsContent>
			</Tabs>
			<section
				aria-label={t("qr.alt")}
				className="row-start-1 flex min-h-0 min-w-0 items-center gap-3 border-b border-border bg-background p-3 @lg/qr:col-start-2 @lg/qr:flex-col @lg/qr:items-stretch @lg/qr:gap-4 @lg/qr:border-b-0 @lg/qr:border-l @lg/qr:p-6"
			>
				<h3 className="hidden items-center gap-2 font-semibold @lg/qr:flex">
					<ScanLineIcon className="size-4" aria-hidden="true" />
					{t("preview")}
				</h3>
				<div className="workspace flex h-[clamp(5rem,19dvh,10rem)] w-[42%] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border p-2 @lg/qr:h-auto @lg/qr:min-h-0 @lg/qr:w-full @lg/qr:flex-1 @lg/qr:p-6">
					<canvas
						ref={preview}
						role="img"
						aria-label={t("qr.alt")}
						hidden={!showPreview}
						className="max-h-full max-w-full rounded-md shadow-sm"
					/>
					{!showPreview && (
						<QrCodeIcon
							className="size-12 text-muted-foreground/40 @lg/qr:size-20"
							strokeWidth={1}
							aria-hidden="true"
						/>
					)}
				</div>
				<p
					className={`min-w-0 text-xs leading-relaxed @lg/qr:min-h-16 @lg/qr:text-sm ${error ? "text-destructive" : "text-muted-foreground"}`}
					role="status"
				>
					{result?.url && (
						<CheckIcon className="mr-1 inline size-4 text-success-ink" aria-hidden="true" />
					)}
					{t(`qr.${status}`)}
					{error && showPreview && " " + t("qr.previous")}
				</p>
			</section>
			<div className="col-span-full flex flex-wrap items-center justify-end gap-2 border-t border-border px-3 py-3 @lg/qr:gap-3 @lg/qr:px-6 @lg/qr:py-4">
				<div className="flex items-center gap-3">
					<span className="hidden font-medium @lg/qr:inline">{t("qr.output")}</span>
					<Select
						value={String(width)}
						onValueChange={(v) => setDesign({ ...design, width: Number(v) })}
					>
						<SelectTrigger
							className="min-h-11 px-2 text-xs tabular-nums @min-[18rem]/qr:w-30 @lg/qr:w-36 @lg/qr:text-sm"
							aria-label={t("qr.output")}
						>
							<SelectValue />
						</SelectTrigger>
						<SelectContent position="popper" side="top" align="start">
							<SelectGroup>
								{widths.map((w) => (
									<SelectItem className="min-h-10 tabular-nums" key={w} value={String(w)}>
										{w} × {(height * w) / width} px
									</SelectItem>
								))}
							</SelectGroup>
						</SelectContent>
					</Select>
				</div>
				<Button
					asChild={!!result?.url}
					disabled={!result?.url}
					size="lg"
					className="h-auto min-h-11 gap-2 whitespace-normal @max-lg/qr:flex-1 @max-lg/qr:px-1 @max-lg/qr:text-xs"
				>
					{result?.url ? (
						<a
							href={result.url}
							download="bago-i-post-qr.png"
							onClick={() => trackAction("qr_download_requested")}
						>
							<DownloadIcon aria-hidden="true" />
							{t("qr.download")}
						</a>
					) : (
						<span className="inline-flex min-w-0 items-center gap-2">
							<DownloadIcon aria-hidden="true" />
							{t("qr.download")}
						</span>
					)}
				</Button>
			</div>
		</div>
	);
}
