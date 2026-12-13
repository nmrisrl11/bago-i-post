import rules from "./eph.json" with { type: "json" };
import { profileSchema } from "./profile.ts";

const alphabet = new Intl.Collator("en", { sensitivity: "base", ignorePunctuation: true });
const profile = profileSchema.parse(rules);
profile.keywords.sort((a, b) => alphabet.compare(a.text, b.text));
profile.hashtags.official.sort(alphabet.compare);

export { profile as ephProfile };
