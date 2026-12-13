import { retryDelay } from "@/lib/presence-protocol";
import { useEffect, useState } from "react";

import { createSession, joinPresence, validRoom, type Room } from "@/lib/presence-session";
const idleMs = 120_000;
const heartbeatMs = 30_000;

function decode(data: string): Room | null {
	try {
		const room = JSON.parse(data);
		if (validRoom(room)) return room;
	} catch {
		/* Discard invalid snapshots. */
	}
	return null;
}

export function usePresence(endpoint: string) {
	const [room, setRoom] = useState<Room | null>(null);
	useEffect(() => {
		if (!endpoint || !window.WebSocket) return;
		const session = createSession();
		let leave: (() => void) | undefined;
		let idle: number | undefined;
		let failures = 0,
			retryAt = 0;
		function lead(publish: (room: Room | null) => void) {
			let socket: WebSocket | undefined;
			let retry: number | undefined, heartbeat: number | undefined;
			let pending = false,
				active = true;
			function disconnect() {
				window.clearTimeout(retry);
				retry = undefined;
				window.clearInterval(heartbeat);
				const current = socket;
				socket = undefined;
				current?.close();
				publish(null);
			}
			function retryLater() {
				disconnect();
				if (!active) return;
				retryAt = Date.now() + retryDelay(failures++);
				connect();
			}
			function connect() {
				if (!active || socket || retry !== undefined) return;
				const remaining = retryAt - Date.now();
				if (remaining > 0) {
					retry = window.setTimeout(() => {
						retry = undefined;
						connect();
					}, remaining);
					return;
				}
				let ws: WebSocket;
				try {
					ws = new WebSocket(endpoint, session.protocol);
				} catch {
					retryLater();
					return;
				}
				socket = ws;
				pending = false;
				heartbeat = window.setInterval(() => {
					if (ws.readyState !== WebSocket.OPEN || pending) {
						retryLater();
						return;
					}
					pending = true;
					ws.send("ping");
				}, heartbeatMs);
				ws.onmessage = (event) => {
					if (socket !== ws) return;
					if (event.data === "pong") {
						if (pending) {
							pending = false;
							failures = 0;
							retryAt = 0;
						}
						return;
					}
					const snapshot = decode(event.data);
					if (!snapshot) {
						retryLater();
						return;
					}
					session.remember(session.id, snapshot.self);
					publish(snapshot);
				};
				ws.onclose = () => {
					if (socket === ws) retryLater();
				};
			}
			connect();
			return () => {
				active = false;
				disconnect();
			};
		}
		function pause() {
			window.clearTimeout(idle);
			leave?.();
			leave = undefined;
			setRoom(null);
		}
		function resume() {
			if (document.hidden || !navigator.onLine) return;
			window.clearTimeout(idle);
			idle = window.setTimeout(pause, idleMs);
			leave ??= joinPresence(session, setRoom, lead);
		}
		function visibility() {
			if (document.hidden) pause();
			else resume();
		}
		// Activity resets a local timer only. Never send interaction events.
		const signals = ["pointerdown", "keydown", "scroll", "online", "pageshow"];
		for (const signal of signals) window.addEventListener(signal, resume, { passive: true });
		window.addEventListener("offline", pause);
		window.addEventListener("pagehide", pause);
		window.addEventListener("pagehide", session.releaseIdentity);
		document.addEventListener("visibilitychange", visibility);
		const start = window.setTimeout(resume, 0);
		return () => {
			window.clearTimeout(start);
			for (const signal of signals) window.removeEventListener(signal, resume);
			window.removeEventListener("offline", pause);
			window.removeEventListener("pagehide", pause);
			window.removeEventListener("pagehide", session.releaseIdentity);
			session.releaseIdentity();
			document.removeEventListener("visibilitychange", visibility);
			pause();
		};
	}, [endpoint]);
	return room;
}
