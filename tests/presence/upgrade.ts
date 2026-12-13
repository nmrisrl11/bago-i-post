import { get } from "node:http";
import { randomBytes } from "node:crypto";
// Browser WebSockets hide rejected HTTP responses. Inspect a loopback upgrade directly.
export function upgrade(protocol: string) {
	return new Promise<number>((resolve, reject) => {
		const req = get(
			"http://127.0.0.1:8788/presence",
			{
				headers: {
					Origin: "http://127.0.0.1:5178",
					Upgrade: "websocket",
					Connection: "Upgrade",
					"Sec-WebSocket-Version": "13",
					"Sec-WebSocket-Key": randomBytes(16).toString("base64"),
					"Sec-WebSocket-Protocol": protocol,
				},
			},
			(res) => {
				res.resume();
				resolve(res.statusCode ?? 0);
			},
		);
		req.on("upgrade", (_, socket) => {
			socket.destroy();
			resolve(101);
		});
		req.on("error", reject);
	});
}
