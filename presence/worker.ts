import { codenames } from "../src/data/codenames";
import { DurableObject } from "cloudflare:workers";

import { protocolPattern } from "../src/lib/presence-protocol";
function unavailable(status: 429 | 503, seconds: number) {
	return new Response(null, {
		status,
		headers: { "Retry-After": String(seconds), "Cache-Control": "no-store" },
	});
}

interface Env {
	NETWORK_LIMIT: RateLimit;
	SESSION_LIMIT: RateLimit;
	ROOM_LIMIT?: string;
	ROOM: DurableObjectNamespace<PresenceRoom>;
	ALLOWED_ORIGINS: string;
}

export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		if (url.pathname === "/health") return new Response("ok");
		if (url.pathname !== "/presence" || url.search || request.method !== "GET")
			return new Response(null, { status: 404 });
		if (!env.ALLOWED_ORIGINS.split(",").includes(request.headers.get("Origin") ?? ""))
			return new Response(null, { status: 403 });
		if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket")
			return new Response(null, { status: 426 });
		const match = request.headers.get("Sec-WebSocket-Protocol")?.match(protocolPattern);
		if (!match || Number(match[2]) >= codenames.length) return new Response(null, { status: 400 });
		try {
			// The network key is used only at the Worker boundary. Never put it in the roster.
			const network = request.headers.get("CF-Connecting-IP") || "local";
			if (!(await env.NETWORK_LIMIT.limit({ key: network })).success) return unavailable(429, 10);
			if (!(await env.SESSION_LIMIT.limit({ key: match[1] })).success) return unavailable(429, 60);
			return await env.ROOM.getByName("bago-i-post").fetch(request);
		} catch {
			return unavailable(503, 60);
		}
	},
} satisfies ExportedHandler<Env>;

export class PresenceRoom extends DurableObject<Env> {
	// Short, in-memory holds protect names during network drops. Never persist visitor keys.
	private lastRoster = "";
	private readonly holds = new Map<number, { id: string; until: number }>();
	private readonly capacity: number;
	constructor(ctx: DurableObjectState, env: Env) {
		super(ctx, env);
		const limit = Number(env.ROOM_LIMIT);
		this.capacity =
			Number.isInteger(limit) && limit > 0 ? Math.min(limit, codenames.length) : codenames.length;
	}
	fetch(request: Request) {
		const protocol = request.headers.get("Sec-WebSocket-Protocol");
		const match = protocol?.match(protocolPattern);
		if (!match) return new Response(null, { status: 400 });
		const key = match[1];
		const members = this.members();
		// Allow one overlapping handoff, never an unlimited set of duplicate sockets.
		if (members.filter((ws) => ws.deserializeAttachment().id === key).length >= 2)
			return unavailable(429, 10);
		const visitors = new Map<string, number>(
			members.map((socket) => {
				const { id, slot } = socket.deserializeAttachment();
				return [id, slot];
			}),
		);
		const used = new Set(visitors.values());
		if (!visitors.has(key) && used.size >= this.capacity) return unavailable(503, 60);
		// Prefer the last slot on reconnect. A short handover can overlap two sockets.
		for (const [index, hold] of this.holds) {
			if (hold.until <= Date.now() || hold.id === key) this.holds.delete(index);
		}
		const preferred = Number(match?.[2]);
		const available = (slot: number) => !used.has(slot) && !this.holds.has(slot);
		const free = codenames.map((_, i) => i).filter(available);
		// A full room can reclaim a disconnected slot before its hold expires.
		const pool = free.length ? free : codenames.map((_, i) => i).filter((i) => !used.has(i));
		const slot =
			visitors.get(key) ??
			(pool.includes(preferred)
				? preferred
				: pool[crypto.getRandomValues(new Uint32Array(1))[0] % pool.length]);
		this.holds.delete(slot);

		const [client, server] = Object.values(new WebSocketPair());
		this.ctx.acceptWebSocket(server);
		server.serializeAttachment({ id: key, slot });
		this.publish([...members, server], server);
		return new Response(null, {
			status: 101,
			webSocket: client,
			headers: protocol ? { "Sec-WebSocket-Protocol": protocol } : {},
		});
	}
	private members() {
		return this.ctx
			.getWebSockets()
			.filter(
				(ws) =>
					ws.readyState === WebSocket.OPEN && typeof ws.deserializeAttachment()?.id === "string",
			);
	}
	private publish(members: WebSocket[], joining?: WebSocket) {
		const assigned = members.map((ws) => ws.deserializeAttachment()?.slot as number);
		const slots = [...new Set(assigned)].sort((a, b) => a - b);
		// Overlapping reconnects and concurrent closes can produce identical rosters.
		const signature = slots.join(",");
		const changed = signature !== this.lastRoster;
		this.lastRoster = signature;
		members.forEach((ws, index) => {
			if (!changed && ws !== joining) return;
			try {
				ws.send(JSON.stringify({ self: assigned[index], slots }));
			} catch {
				ws.close(1011, "Disconnected");
			}
		});
	}
	webSocketMessage(ws: WebSocket, message: string | ArrayBuffer) {
		// Validate even heartbeat traffic. An automatic reply would bypass this limit.
		const member = ws.deserializeAttachment();
		const now = Date.now();
		if (message === "ping" && member?.id && (!member.lastPing || now - member.lastPing >= 5000)) {
			ws.serializeAttachment({ ...member, lastPing: now });
			ws.send("pong");
			return;
		}
		ws.close(1008, "Unexpected message");
		this.leave(ws);
	}
	webSocketClose(ws: WebSocket, code: number) {
		// Our compatibility date requires an explicit close response.
		ws.close(code === 1000 ? 1000 : 1001);
		this.leave(ws);
	}
	webSocketError(ws: WebSocket) {
		this.leave(ws);
	}
	private leave(ws: WebSocket) {
		const current = this.members().filter((other) => other !== ws);
		const prior = ws.deserializeAttachment();
		if (prior?.id && !current.some((other) => other.deserializeAttachment().slot === prior.slot)) {
			this.holds.set(prior.slot, { id: prior.id, until: Date.now() + 120_000 });
		}
		this.publish(current);
	}
}
