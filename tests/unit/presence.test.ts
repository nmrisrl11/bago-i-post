import { expect, it } from "vitest";
import { hostedEndpoint } from "../../src/lib/presence-endpoint";
import { app } from "../../src/data/content";
import { codenames } from "../../src/data/codenames";
it("has a unique Filipino codename for every room slot", () => {
	expect(codenames).toHaveLength(128);
	expect(new Set(codenames).size).toBe(codenames.length);
	expect(codenames).toEqual([...codenames].sort((a, b) => a.localeCompare(b, "fil")));
});

it("restricts hosted presence to the canonical site and a secure Worker URL", () => {
	const site = new URL(app.origin).origin;
	const url = "wss://bago-i-post-presence.example.workers.dev/presence";
	expect(hostedEndpoint(url, site)).toBe(url);
	expect(hostedEndpoint(url, "https://preview.example.org")).toBe("");
	for (const invalid of [
		"",
		"bad URL",
		"ws://example.org/presence",
		"https://example.org/presence",
		"wss://user@example.org/presence",
		"wss://example.org/other",
		url + "?token=test",
		url + "#hash",
	])
		expect(hostedEndpoint(invalid, site)).toBe("");
});
