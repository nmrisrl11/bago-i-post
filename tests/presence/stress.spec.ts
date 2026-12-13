import { upgrade } from "./upgrade";
import { test, expect, type Page } from "@playwright/test";
import { validRoom, type Room } from "../../src/lib/presence-session";

const endpoint = "ws://127.0.0.1:8788/presence";

test("measures 20 independent visitors through a heartbeat, reloads and burst departures", async ({
	browser,
	baseURL,
}) => {
	test.setTimeout(180_000);
	const stats = {
		connections: 0,
		upFrames: 0,
		upBytes: 0,
		downFrames: 0,
		downBytes: 0,
		pongs: 0,
		pongBytes: 0,
		invalid: 0,
	};
	const pages: Page[] = [];
	const answered = new Set<Page>();
	const rooms = new Map<Page, Room>();
	const report = (phase: string) => console.log(phase, JSON.stringify(stats));
	async function open() {
		const p = await browser.newPage({ baseURL });
		pages.push(p);
		p.on("websocket", (ws) => {
			if (ws.url() !== endpoint) return;
			stats.connections++;
			ws.on("framesent", ({ payload }) => {
				stats.upFrames++;
				stats.upBytes += Buffer.byteLength(payload);
				if (payload !== "ping") stats.invalid++;
			});
			ws.on("framereceived", ({ payload }) => {
				stats.downFrames++;
				stats.downBytes += Buffer.byteLength(payload);
				if (payload === "pong") {
					answered.add(p);
					stats.pongs++;
					stats.pongBytes += Buffer.byteLength(payload);
					return;
				}
				const room = JSON.parse(String(payload));
				if (!validRoom(room) || Object.keys(room).sort().join() !== "self,slots") stats.invalid++;
				rooms.set(p, room);
			});
		});
		await p.goto("/");
	}
	async function agree(active: Page[]) {
		await Promise.all(
			active.map((p) =>
				expect(p.getByRole("button", { name: active.length + " online", exact: true })).toBeVisible(
					{ timeout: 20000 },
				),
			),
		);
		const slots = active.map((p) => rooms.get(p)?.self);
		expect(new Set(slots).size).toBe(active.length);
		for (const p of active) expect(new Set(rooms.get(p)?.slots)).toEqual(new Set(slots));
		return slots;
	}
	try {
		for (let i = 0; i < 4; i++) await Promise.all(Array.from({ length: 5 }, open));
		const initial = await agree(pages);
		expect(stats.connections).toBe(20);
		report("joined");
		await expect.poll(() => answered.size, { timeout: 45000 }).toBe(20);
		report("heartbeat");
		expect(stats.invalid).toBe(0);
		for (let i = 0; i < 5; i++) {
			rooms.delete(pages[0]);
			await pages[0].reload();
			expect(await agree(pages)).toEqual(initial);
		}
		report("reloaded");
		// The test Worker is capped at 20. The overflow browser is outside the traffic sample.
		expect(await upgrade("visitor." + crypto.randomUUID() + ".-1")).toBe(503);
		const waiting = await browser.newPage({ baseURL });
		try {
			await waiting.clock.install({ time: new Date(2026, 0, 1) });
			await waiting.clock.pauseAt(new Date(2026, 0, 1, 0, 0, 5));
			const denied = waiting.waitForEvent("websocket", (ws) => ws.url() === endpoint);
			await waiting.goto("/");
			await waiting.locator("#draft").waitFor();
			await waiting.clock.fastForward(100);
			const socket = await denied;
			await expect.poll(() => socket.isClosed()).toBe(true);
			await expect(waiting.getByRole("button", { name: /online/ })).toHaveCount(0);
			const draft = waiting.locator("#draft");
			await draft.fill("Waiting visitor #ask");
			await waiting.getByRole("button", { name: "Check draft" }).click();
			expect(await agree(pages)).toEqual(initial);
			await Promise.all(pages.slice(10).map((p) => p.close()));
			expect(await agree(pages.slice(0, 10))).toEqual(initial.slice(0, 10));
			await Promise.all(pages.slice(1, 10).map((p) => p.close()));
			await agree([pages[0]]);
			report("one left");
			await waiting.clock.fastForward(4000);
			await expect(waiting.getByRole("button", { name: "2 online" })).toBeVisible();
			await expect(pages[0].getByRole("button", { name: "2 online" })).toBeVisible();
			await expect(draft).toHaveValue("Waiting visitor #ask");
		} finally {
			await waiting.close();
		}
		expect(stats.invalid).toBe(0);
		expect(stats.connections).toBe(25);
	} finally {
		await Promise.all(pages.map((p) => p.close()));
	}
});
