import { expect, it } from "vitest";
import { filterPageview } from "../../src/lib/analytics";
import { app } from "../../src/data/content";

it("sends only canonical editor page views", () => {
	for (const path of ["/", "/fil/"]) {
		const url = new URL(path, app.origin).href;
		expect(filterPageview({ type: "pageview", url: url + "?q=synthetic#private" })).toEqual({
			type: "pageview",
			url,
		});
	}
	for (const url of ["/other", "https://example.org/"])
		expect(filterPageview({ type: "pageview", url })).toBeNull();
	expect(filterPageview({ type: "event", url: app.origin })).toBeNull();
});
