# Bago I-post — Agent instructions

Bago I-post is a browser-based draft checker for Facebook groups. The project folder is `bago-i-post`. The first rules profile is for El PatronHUB (EPH). The display name and interface work independently of the active group.

**Tagline** · Check first. Post with confidence.

## Start here

- Read the [MVP](docs/mvp.md), [rules guide](docs/rules.md), and [architecture](docs/architecture.md) before changing validation behavior.
- Use the [brand](docs/brand.md) and [design system](docs/design-system.md) for interface or copy changes.
- Follow the [implementation plan](docs/implementation-plan.md) for the current phase and the [development guide](docs/development.md) for verification.
- Update the affected guide in the same change when behavior, profile format, copy, or release status changes. The [documentation index](docs/README.md) lists the owner of each decision.

## Project skills

Use [load-project-context](.agents/skills/load-project-context/SKILL.md) for a new session or handoff. Choose only the skills relevant to the current task from the [agent skills guide](docs/development.md#agent-skills). Apply the existing brand, accessibility, and local-draft rules when using upstream guidance. Use synthetic drafts and local test pages for UI checks.

Use [sync-and-push](.agents/skills/sync-and-push/SKILL.md) when the user requests a Git handoff. Follow the user's requested scope and verify the intended destination before publishing changes.

## Product and architecture

1. Keep draft checking in the browser. Keep draft text in React state during the session. Keep drafts out of requests, logs, analytics, persistent storage, and rule files. Clipboard writes happen when the user chooses Copy draft.
2. Build the initial app with React, TypeScript, Vite, Tailwind CSS v4, shadcn/ui with Radix, shared styles in src/styles, and a native textarea. Keep the checker deterministic and independent of React, the DOM, and the group name. Maintain one versioned rule profile contract.
3. Treat listed keyword matches as findings. Keep official hashtag checks scoped to Post mode. Treat uncertain link, outside-share, and attachment rules as manual review. Use the rules guide as the source for implemented behavior.
4. Preserve the user's draft, including whitespace, casing, and line breaks, when checking it. Apply edits only through explicit user actions. The checker must never publish content or interact with Facebook on a member's behalf.
5. Keep private guide material out of public assets, test fixtures, and release bundles unless redistribution is approved. The owner requested the built-in El PatronHUB profile in src/lib/rules/eph.json. Validate it against the v1 schema. Keep source guides private and confirm redistribution before public release.
6. Keep outcomes accessible through labels, text, and visible focus. Preserve keyboard editing and mobile paste, selection, and copy. Use "No issues found in the published checks" for a clean result when active checks ran successfully.

## Code and UI conventions

- Check [src/data/content.ts](src/data/content.ts) first for all static product content. Keep shared identity and routes there. Add interface strings to both [English](src/data/locales/en.json) and [Filipino](src/data/locales/fil.json). Use react-i18next with typed keys, complete phrases, matching interpolation variables and plural forms. Preserve the draft, group names, terms, official tags and match ranges. Follow the [language guide](docs/architecture.md#language-and-discovery) and test both routes at 320 px and desktop. Never hardcode product identity, labels, messages, guide URLs, or discovery metadata in components, the checker, HTML, or a separate manifest. Keep rule lists and limits in the validated profile. Follow the [menu and control guidance](docs/design-system.md#menus-and-related-controls).

- Import Lucide components directly from lucide-react with their exported Icon suffix, such as CheckIcon, HashIcon, and UploadIcon. Use the suffixed export in generated shadcn code too. Use the LucideIcon type for reusable icon props. See the [icon guide](docs/design-system.md#icons).
- Check src/components/ui and installed dependencies before creating a control. Compose existing primitives first. For a missing primitive, use `npm run ui -- add <component>` and review generated imports, styles and dependency changes. Preserve local customizations. Keep semantic landmarks and native text editing behavior.
- Keep shared page structure in src/components/layout and draft-specific components in src/features/editor. Use semantic colors from src/styles/tokens.css and canonical Tailwind utilities where available. Keep src/styles/index.css as the Tailwind entry for the build, linting, editor, and shadcn configuration.
- Keep text labels on primary actions, give icon-only controls an accessible name, and pair status colors with a message. Preserve visible focus and keyboard access. Keep transitions brief, target specific properties in app styles, and respect reduced-motion preferences.
- Keep profile validation and matching in src/lib/rules. When changing a check, preserve textarea offsets and update the relevant rule or schema guide. Verify the affected mode and include a test for behavior the current suite does not cover.
- Keep maintainer notes in docs/todo.local.md. Update the relevant guide with behavior or tooling changes. Preserve upstream terms and use the Skills CLI with skills-lock.json when updating vendored skills.

## Development

Use the checked-in npm scripts for lint, format, type, unit, browser, and build checks. Follow the development guide for commands. Use synthetic examples in code, screenshots, and tests. Keep deployment and the group's announcement under the owner's control.
