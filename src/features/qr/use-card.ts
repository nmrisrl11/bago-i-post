import { useEffect, useRef, useState } from "react";
import { renderCard, type Card } from "./render";
import Verifier from "./verify.worker?worker&inline";

type Status = "tooLong" | "unreadable" | "failed" | "verified";
type Result = { card: Card; status: Status; url?: string };

export function useCard(card: Card) {
	const preview = useRef<HTMLCanvasElement>(null);
	const verifier = useRef<Worker | null>(null);
	const serial = useRef(0);
	const [result, setResult] = useState<Result>();
	const [painted, setPainted] = useState(false);
	useEffect(
		() => () => {
			verifier.current?.terminate();
			verifier.current = null;
		},
		[],
	);
	useEffect(() => {
		if (!card.text.trim()) return;
		const id = ++serial.current;
		let active = true;
		let url: string | undefined;
		const timer = window.setTimeout(() => {
			try {
				if (card.text.length > 1200 || new TextEncoder().encode(card.text).length > 1200) {
					setResult({ card, status: "tooLong" });
					return;
				}
				const canvas = document.createElement("canvas");
				const { pixels, bytes } = renderCard(canvas, card);
				const worker = (verifier.current ??= new Verifier());
				worker.onerror = () => {
					worker.terminate();
					verifier.current = null;
					if (active) setResult({ card, status: "failed" });
				};
				worker.onmessage = ({ data }: MessageEvent<{ id: number; status: Status }>) => {
					if (!active || id !== data.id) return;
					if (data.status !== "verified") {
						setResult({ card, status: data.status });
						return;
					}
					canvas.toBlob((blob) => {
						const display = preview.current;
						if (!active || !display) return;
						if (!blob) {
							setResult({ card, status: "failed" });
							return;
						}
						// Resize and paint in one task. The prior frame stays visible during validation.
						display.width = canvas.width;
						display.height = canvas.height;
						display.getContext("2d")!.drawImage(canvas, 0, 0);
						url = URL.createObjectURL(blob);
						setPainted(true);
						setResult({ card, status: "verified", url });
					}, "image/png");
				};
				worker.postMessage({ pixels, bytes, id }, [pixels.data.buffer]);
			} catch {
				setResult({ card, status: "failed" });
			}
		}, 180);
		return () => {
			active = false;
			clearTimeout(timer);
			if (url) URL.revokeObjectURL(url);
			if (verifier.current) verifier.current.onmessage = null;
		};
	}, [card]);
	return { preview, painted, result: result?.card === card ? result : undefined };
}
