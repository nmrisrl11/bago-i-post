import { sessionPattern } from "./presence-protocol";
import { codenames } from "../data/codenames";

const key = "bago-i-post-presence";
const identityPrefix = key + ":identity:";
const identityPattern = /^([a-f0-9-]{36}):(\d{1,3})$/;
export type Room = { self: number; slots: number[] };
export function validRoom(room: Room): boolean {
	return (
		Array.isArray(room?.slots) &&
		room.slots.length <= codenames.length &&
		room.slots.includes(room.self) &&
		room.slots.every((slot) => Number.isInteger(slot) && slot >= 0 && slot < codenames.length) &&
		new Set(room.slots).size === room.slots.length
	);
}

// A tab keeps only its temporary connection key and last assigned slot across reloads.
export function createSession() {
	let id: string = crypto.randomUUID();
	let slot = -1;
	let release: (() => void) | undefined;
	// A shared lock lives as long as the page, even when its socket is paused.
	// A fresh tab can discover it without waking a suspended tab or storing a persistent ID.
	function holdIdentity() {
		if (!navigator.locks || slot < 0 || release) return;
		const held = new Promise<void>((resolve) => {
			release = resolve;
		});
		void navigator.locks
			.request(identityPrefix + id + ":" + slot, { mode: "shared" }, () => held)
			.catch(() => {});
	}
	function releaseIdentity() {
		release?.();
		release = undefined;
	}

	try {
		const saved = JSON.parse(sessionStorage.getItem(key) ?? "null");
		if (
			saved &&
			sessionPattern.test(saved.id) &&
			Number.isInteger(saved.slot) &&
			saved.slot >= 0 &&
			saved.slot < codenames.length
		) {
			id = saved.id;
			slot = saved.slot;
		}
	} catch {
		/* Storage may be blocked. */
	}
	return {
		releaseIdentity,
		async inherit(signal: AbortSignal) {
			const { held } = await navigator.locks.query();
			if (signal.aborted) return;
			for (const lock of held ?? []) {
				if (!lock.name?.startsWith(identityPrefix)) continue;
				const match = identityPattern.exec(lock.name.slice(identityPrefix.length));
				if (match && sessionPattern.test(match[1]) && Number(match[2]) < codenames.length) {
					this.remember(match[1], Number(match[2]));
					break;
				}
			}
		},
		get id() {
			return id;
		},
		get protocol() {
			return "visitor." + id + "." + slot;
		},
		remember(next: string, self: number) {
			if (release && id === next && slot === self) return;
			releaseIdentity();
			id = next;
			slot = self;
			holdIdentity();
			try {
				sessionStorage.setItem(key, JSON.stringify({ id, slot }));
			} catch {
				/* Keep the in-memory session. */
			}
		},
	};
}

// Only the lock holder opens a socket. Waiting tabs mirror its snapshots and
// automatically take over when it goes idle, navigates away or closes.
export function joinPresence(
	session: ReturnType<typeof createSession>,
	listen: (room: Room | null) => void,
	connect: (publish: (room: Room | null) => void) => () => void,
) {
	if (!navigator.locks || !window.BroadcastChannel) return connect(listen);
	const channel = new BroadcastChannel(key);
	const controller = new AbortController();
	let stop: (() => void) | undefined;
	let latest: Room | null = null;
	function announce() {
		channel.postMessage({ id: session.id, room: latest });
	}
	channel.onmessage = ({ data }) => {
		if (data === "sync") {
			if (stop && latest) announce();
			return;
		}
		if (stop || !data || !sessionPattern.test(data.id)) return;
		if (data.room === null) {
			listen(null);
			return;
		}
		if (validRoom(data.room)) {
			session.remember(data.id, data.room.self);
			listen(data.room);
		}
	};
	channel.postMessage("sync");
	void navigator.locks
		.request(key, { signal: controller.signal }, async () => {
			await session.inherit(controller.signal);
			if (controller.signal.aborted) return;
			stop = connect((room) => {
				latest = room;
				listen(room);
				announce();
			});
			await new Promise<void>((resolve) =>
				controller.signal.addEventListener("abort", () => resolve(), { once: true }),
			);
		})
		.catch(() => {
			if (!controller.signal.aborted && !stop) stop = connect(listen);
		});
	return () => {
		controller.abort();
		stop?.();
		channel.close();
	};
}
