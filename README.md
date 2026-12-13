# Bago I-post

**Check muna, then post.**

A browser-based draft checker for Facebook groups. Paste a draft, review keyword and link findings, choose an official hashtag for posts, and copy the revised text.

The app opens with synthetic sample rules. Use **Load rules** to import a compatible group JSON file. Drafts and imported rules stay in the current tab.

## Run locally

```sh
npm ci
npm run dev
```

Use Node.js 24 or newer. On PowerShell, use `npm.cmd` if the `npm.ps1` shim is blocked.

## Checks

```sh
npm run lint:all
npm run format:check
npm run typecheck
npm test
npx playwright install chromium --only-shell
npm run test:e2e
```

`npm run build` writes the static site to `dist/`. For profile format, product decisions, and development notes, start with the [documentation index](docs/README.md).

## License

Bago I-post's original software and documentation are licensed under the [MIT License](LICENSE). See [Third-party notices](THIRD_PARTY_NOTICES.md) for bundled fonts, adapted UI components, and installed agent skills.
