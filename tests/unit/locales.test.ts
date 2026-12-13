import { expect, it } from "vitest";
import { locales } from "../../src/data/content";

function translationShape(value: unknown): unknown {
	if (typeof value === "string") {
		expect(value.trim()).not.toBe("");
		return (value.match(/{{[^{}]+}}/g) ?? []).sort();
	}
	if (value && typeof value === "object")
		return Object.fromEntries(
			Object.entries(value).map(([key, child]) => [key, translationShape(child)]),
		);
	throw new Error("Expected translated text");
}
it("keeps Filipino and English keys, plural forms and interpolation variables aligned", () => {
	expect(translationShape(locales.fil)).toEqual(translationShape(locales.en));
});
