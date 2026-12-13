const name = "Bago I-post";
export const app = {
	name,
	title: name + " — Facebook Post and Comment Checker",
	slogan: "Malinaw. Madaling hanapin.",
	heading: "Check a Facebook group post or comment.",
	description:
		"Check Facebook group posts and comments for flagged words and links. Choose official hashtags, tidy spacing and preview your draft before sharing.",
	keywords: [
		"Facebook group post checker",
		"Facebook comment checker",
		"Facebook group rules checker",
		"official hashtags",
		"Facebook post preview",
		"Taglish draft checker",
	],
	logo: "/brand/logo.webp?v=2",
	favicon: { light: "/favicon.svg?v=2", dark: "/favicon-dark.svg" },
	themeKey: "bago-i-post-theme",
};

export const guideLinks: Record<string, string | undefined> = {
	"el-patronhub": "https://www.facebook.com/groups/831630898682730/learning_content",
};

export const about = {
	title: "About",
	heading: "Why we built " + name,
	description:
		"We built " +
		name +
		" to help group members write clear posts and comments that follow the group’s guidelines.",
	items: [
		{
			title: "Keep everyday words readable",
			description:
				"Swapping letters for numbers or symbols to dodge a rule can make a comment hard to read. If a word is flagged, try saying what you mean another way.",
		},
		{
			title: "Make good answers easier to find",
			description:
				"Use plain spelling and a relevant official hashtag so someone searching the group later can find the same question and its answers.",
		},
		{
			title: "Review before you share",
			description:
				"Check the latest guidance and decide what to change. You choose what to publish, and group admins make the final moderation decisions.",
		},
	],
};
export const help = {
	title: "How it works",
	description: (group: string) =>
		group + " checks are built in. Open View rules to browse the full lists.",
	privacy: "Privacy",
	privacyDescription: name + " never uploads your draft or publishes it to Facebook.",
};
export const privacy = [
	{
		title: "Your draft stays in this tab",
		description: "Checks run in your browser. Reloading or closing this tab clears the draft.",
	},
	{
		title: "You control the clipboard",
		description:
			"Only Copy draft writes to your clipboard. Clearing the editor won’t erase a copy you’ve already made.",
	},
	{
		title: "Your theme is remembered",
		description: "The app saves only your theme preference in this browser.",
	},
];
export const steps = [
	{
		title: "Write or paste",
		description:
			"Choose Post or Comment. Paste to check automatically, or type and select Check draft.",
	},
	{
		title: "Review the matches",
		description: "Select a match to find it. Rephrase flagged terms and remove links.",
	},
	{
		title: "Choose hashtags for posts",
		description:
			"Choose a relevant official hashtag and check the total in the picker. Comments can skip this step.",
	},
	{
		title: "Check again and copy",
		description:
			"Use Normalize to review spacing and repeated post tags. Preview your draft, then choose Copy draft and paste it into Facebook.",
	},
];

export const appCopy = {
	reviewCount: (count: number) => count + (count === 1 ? " item" : " items") + " to review.",
	previewTitle: (mode: string) => mode + " preview",
	rulesTitle: (group: string, mode: string) => group + " " + mode + " rules",
	removeLink: (url: string) => "Remove link " + url,
	replaceWith: (value: string) => "Replace with “" + value + "”",
	variant: (term: string) => "form of “" + term + "”",
	issueCount: (count: number) => count + (count === 1 ? " issue" : " issues"),
	minimumTags: (min: number) => "Use at least " + min + " different official hashtags.",
	tooManyTags: (count: number, max: number) =>
		"This post has " + count + " hashtags. The limit is " + max + ".",
	tagLimits: (min: number, max: number) =>
		(min > 0 ? "At least " + min + " official " + (min === 1 ? "tag" : "tags") + ". " : "") +
		"Up to " +
		max +
		" total.",
	officialPosts: (group: string) => "official " + group + " posts",
	reminder: "Rules can change. Check the latest",
	beforeSharing: "before sharing.",
	newTab: " (opens in a new tab)",
	draftCleared: "Draft cleared.",
	cleanResult: "No issues found in the published checks.",
	draftCopied: "Draft copied.",
	copied: "Copied",
	copyPending: "Copying…",
	manualTitle: "Copy manually",
	copyFailure: "Automatic copy is unavailable.",
	copyKeys: "Press Ctrl+C or ⌘C to copy the selected text.",
	copyTouch: "Touch and hold the selected text, then choose Copy.",
	selectAll: "Select all",
	manualLabel: "Draft to copy",
	theme: "Theme",
	system: "System",
	light: "Light",
	dark: "Dark",
	close: "Close",
	keywordGuidance: "Select a term to find and rephrase it in your draft.",
	linksAreNotAllowed: "Links are not allowed.",
	reviewLinks: "Check with a group admin before sharing links.",
	addAnOfficialHashtag: "Add an official hashtag that fits your post.",
	post: "Post",
	comment: "Comment",
	preview: "Preview",
	previewHint: "This is a local preview. Text may wrap differently on Facebook.",
	you: "You",
	justNow: "Just now",
	backToDraft: "Back to draft",
	before: "Original",
	after: "Cleaned up",
	compare: "Compare draft versions",
	spacing: "Trim extra spaces and blank lines",
	duplicates: (count: number) =>
		count === 1 ? "Remove 1 repeated hashtag" : "Remove " + count + " repeated hashtags",
	keepFirst: "Keep the first spelling of each hashtag.",
	normalizeHint: "Compare both versions. Choose Apply changes to use the cleaned text.",
	unchangedPost: "Spacing looks good and there are no repeated hashtags.",
	unchangedComment: "Spacing looks good. Comment hashtags stay as written.",

	normalize: "Normalize",
	normalizeDraft: "Normalize draft",
	cancel: "Cancel",
	applyChanges: "Apply changes",
	clear: "Clear",
	undo: "Undo",
	draftType: "Draft type",
	draftPlaceholder: "Paste to check now, or type and choose Check draft.",
	yourDraft: "Your draft",
	copyDraft: "Copy draft",
	checkDraft: "Check draft",
	findAHashtag: "Find a hashtag",
	hashtagChoices: "Hashtag choices",
	added: "Added",
	tagLimitReached: "Tag limit reached. Edit the draft to change tags.",
	reservedTag: "Choose an official tag for the last spot.",
	extraTag: "You can add another official tag or your own.",
	tagHint: "Choose at least one official tag. You can also add your own.",
	officialHashtags: "Official hashtags",
	noMatchingHashtags: "No matching hashtags.",
	prohibitedKeywords: "Prohibited keywords",
	searchRules: "Search rules",
	searchHashtags: "Search hashtags",
	searchKeywords: "Search keywords",
	noLinks: "Leave links out of your draft.",
	confirmLinks: "Check with an admin before sharing links.",
	ruleCategories: "Rule categories",
	noRulesFound: "No matches. Try a shorter search.",
	viewRules: "View rules",
	keywords: "Keywords",
	hashtags: "Hashtags",
	links: "Links",
	keywordHint: "Check for flagged words and rephrase them in your own words.",
	linkHint: "Check links with a group admin.",
	keywordMatches: "Keyword matches",
	remove: "Remove",
	review: "Review",
	staleResult: "Check again after changing your draft or mode.",
	add: "Add",
	alsoChecks: "Also checks",
	updated: "Updated",
	total: "total",
};
export const manifest = {
	name: app.name,
	short_name: app.name,
	description: app.description,
	icons: [
		{ src: "icons/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
		{ src: "icons/icon-512.png?v=2", sizes: "512x512", type: "image/png" },
		{
			src: "icons/icon-maskable-512.png?v=2",
			sizes: "512x512",
			type: "image/png",
			purpose: "maskable",
		},
	],
	display: "standalone",
	start_url: "./",
	background_color: "#FAFAFA",
	theme_color: "#0A0A0A",
};
