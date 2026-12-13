const sessionId = "[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}";
export const sessionPattern = new RegExp("^" + sessionId + "$");
export const protocolPattern = new RegExp("^visitor[.](" + sessionId + ")[.](-1|[0-9]{1,3})$");
export function retryDelay(failures: number) {
	// Half-to-full jitter spreads clients across the whole retry window.
	const ceiling = failures >= 5 ? 120000 : 2000 * 2 ** failures;
	return Math.floor(ceiling * (0.5 + Math.random() * 0.5));
}
