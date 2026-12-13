import { useMemo } from "react";

// Compact only the display label. Preserve the original File for decoding and replacement.
export function formatFileName(name: string) {
	const clean = name
		.normalize("NFC")
		.replace(/[\u202A-\u202E\u2066-\u2069]/gu, "")
		.trim();
	const extension = clean.match(/\.[a-z0-9]{1,8}$/i)?.[0] ?? "";
	const stem = clean
		.slice(0, clean.length - extension.length)
		.replace(/[_\s]+/gu, " ")
		.trim();
	const chars = Array.from(stem);
	const short =
		chars.length > 24
			? chars.slice(0, 12).join("").trimEnd() + "…" + chars.slice(-6).join("").trimStart()
			: stem;
	return (short || clean.slice(0, clean.length - extension.length)) + extension.toLowerCase();
}
export function useFileName(file: File | null) {
	const name = file?.name ?? "";
	return useMemo(() => formatFileName(name), [name]);
}
