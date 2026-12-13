import { create } from "qrcode";

export const widths = [512, 768];
export const inkColors = ["#111111", "#334155", "#1e3a8a", "#115e59", "#582c79", "#831843"];
export const defaults = {
	ink: inkColors[0],
	round: 0,
	size: 15,
	radius: 20,
	titleSize: 56,
	captionSize: 40,
	width: widths[0],
};
export type Design = typeof defaults;
export type Card = {
	text: string;
	title: string;
	caption: string;
	logo: ImageBitmap | null;
	design: Design;
};

export function dimensions({ title, caption, design: { width } }: Card) {
	const scale = width / 1024;
	const top = title.trim() ? 112 * scale : 0;
	const bottom = caption.trim() ? 96 * scale : 0;
	return { width, height: width + top + bottom, top, bottom, scale };
}
function label(
	ctx: CanvasRenderingContext2D,
	text: string,
	y: number,
	size: number,
	bold: boolean,
) {
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#111111";
	ctx.font = (bold ? "700 " : "400 ") + size + "px sans-serif";
	ctx.fillText(text, 512, y, 912);
}
export function renderCard(canvas: HTMLCanvasElement, card: Card) {
	const { text, design, logo, title, caption } = card;
	const { width, height, top, bottom, scale } = dimensions(card);
	const bytes = new TextEncoder().encode(text);
	const { modules } = create([{ data: bytes, mode: "byte" }], { errorCorrectionLevel: "H" });
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
	ctx.fillStyle = "#fff";
	ctx.fillRect(0, 0, width, height);
	ctx.save();
	ctx.scale(scale, scale);
	if (top) label(ctx, title.trim(), 68, design.titleSize, true);
	if (bottom) label(ctx, caption.trim(), (top + width) / scale + 40, design.captionSize, false);
	ctx.restore();
	// Whole pixels per module, with at least four clear modules on every side.
	const unit = Math.floor(width / (modules.size + 8));
	const side = modules.size * unit;
	const margin = Math.floor((width - side) / 2);
	ctx.fillStyle = design.ink;
	for (let row = 0; row < modules.size; row++) {
		for (let col = 0; col < modules.size; col++) {
			if (!modules.get(row, col)) continue;
			const x = margin + col * unit,
				y = top + margin + row * unit;
			if (!design.round || modules.isReserved(row, col)) ctx.fillRect(x, y, unit, unit);
			else {
				ctx.beginPath();
				ctx.roundRect(x, y, unit, unit, (unit * design.round) / 200);
				ctx.fill();
			}
		}
	}
	if (logo) {
		const size = (side * design.size) / 100;
		const x = (width - size) / 2;
		const y = top + (width - size) / 2;
		const radius = (size * design.radius) / 200;
		const pad = Math.max(4 * scale, unit / 2);
		ctx.save();
		ctx.fillStyle = "#fff";
		ctx.beginPath();
		ctx.roundRect(x - pad, y - pad, size + pad * 2, size + pad * 2, radius + pad);
		ctx.fill();
		ctx.beginPath();
		ctx.roundRect(x, y, size, size, radius);
		ctx.clip();
		const cropScale = Math.max(size / logo.width, size / logo.height);
		const w = cropScale * logo.width,
			h = cropScale * logo.height;
		ctx.drawImage(logo, x + (size - w) / 2, y + (size - h) / 2, w, h);
		ctx.restore();
	}
	return { pixels: ctx.getImageData(0, 0, width, height), bytes };
}
