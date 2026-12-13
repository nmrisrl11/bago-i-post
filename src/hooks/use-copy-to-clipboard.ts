import { useCallback, useEffect, useRef, useState } from "react";

type CopyState = "idle" | "pending" | "copied" | "blocked";

export function useCopyToClipboard(onResult: (state: "copied" | "blocked") => void) {
	const [state, setState] = useState<CopyState>("idle");
	const request = useRef(0);
	const timer = useRef<number | undefined>(undefined);
	const cancel = useCallback(() => {
		request.current++;
		window.clearTimeout(timer.current);
	}, []);

	useEffect(() => cancel, [cancel]);

	async function copy(text: string) {
		if (!text || state === "pending") return;
		const id = ++request.current;
		window.clearTimeout(timer.current);
		setState("pending");
		try {
			await navigator.clipboard.writeText(text);
		} catch {
			if (id === request.current) {
				setState("blocked");
				onResult("blocked");
			}
			return;
		}
		if (id !== request.current) return;
		setState("copied");
		onResult("copied");
		timer.current = window.setTimeout(() => setState("idle"), 2200);
	}

	function reset() {
		cancel();
		setState("idle");
	}
	return { copy, state, reset };
}
