import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { MessageCheck } from "../../src/components/brand/message-check";
import { app } from "../../src/data/content";

it("keeps both flat tab icons in sync with the animation-ready SVG", () => {
	for (const theme of ["light", "dark"] as const) {
		const path = "public" + app.favicon[theme].split("?")[0];
		const svg = renderToStaticMarkup(
			createElement(MessageCheck, { width: 64, height: 64, inverted: theme === "dark" }),
		);
		expect(readFileSync(path, "utf8").trim()).toBe(svg);
	}
});
