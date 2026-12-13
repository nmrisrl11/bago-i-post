import { expect, it } from "vitest";
import { codenames } from "../../src/data/codenames";
it("has a unique Filipino codename for every room slot", () => {
	expect(codenames).toHaveLength(128);
	expect(new Set(codenames).size).toBe(codenames.length);
	expect(codenames).toEqual([...codenames].sort((a, b) => a.localeCompare(b, "fil")));
});
