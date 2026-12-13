import { app } from "../data/content";

// Accept a public DNS name and the fixed Worker path only.
export function hostedEndpoint(value: string, origin: string) {
	if (origin !== new URL(app.origin).origin || value.length > 268) return "";
	return /^wss:\/\/(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}\/presence$/.test(value)
		? value
		: "";
}
