import { expect, it } from "vitest";
import { topicHints } from "../../src/data/content";
import { suggestTags } from "../../src/lib/suggest-tags";

it("ranks literal topics ahead of bilingual hints and uses the official spelling", () => {
	expect(
		suggestTags(
			"Paano gumawa ng PCAPPS? Help with photos.",
			["#ask", "#photography", "#PcApps", "#help"],
			topicHints,
		),
	).toEqual(["#PcApps", "#help", "#ask"]);
});
it("ignores existing tags, partial words and URL paths", () => {
	expect(
		suggestTags(
			"I need help #HELP https://example.org/excel helpful",
			["#help", "#excel", "#ask"],
			topicHints,
		),
	).toEqual([]);
	expect(suggestTags("Paano gamitin ang Excel?", ["#books"], topicHints)).toEqual([]);
});
