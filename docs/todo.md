# Bago I-post — Release checklist

## Editor

- [x] Check selected keyword variants in posts and comments while preserving original text ranges.
- [x] Soften field borders, align inset radii, group review messages and restructure Privacy and How it works.
- [x] Use neutral controls, tinted dialog backdrops, and shadcn scroll areas for the picker and rules browser.
- [x] Separate shared layout, editor components and reusable shadcn controls.
- [x] Add the inset workspace, responsive header, and Privacy and How it works dialogs.
- [x] Test built-in El PatronHUB checks on first load and refresh, mode changes, stale results, match selection and dialog focus in desktop and emulated mobile Chromium.
- [x] Cover paste review, literal fragments, per-mode links, mixed tags, preview, normalization and undo.
- [ ] Test clipboard denial.
- [ ] Investigate the Vite warning for the main JavaScript bundle over 500 kB before compression.
- [ ] Check mobile paste, selection and copy on physical devices. Review zoom, screen-reader announcements and long drafts.

## First community release

- [ ] Review the El PatronHUB profile with admins and agree on distribution. Confirm link, outside-share, QR and bracketed-link policies.
- [ ] Set up CI and Git hooks for the [development checks](development.md#local-workflow).
- [ ] Confirm the hosting origin, cache behavior and launch metadata, including the social preview.
- [ ] Verify the deployed build before sharing it with members. Keep analytics decisions separate from the launch.

See the [handoff](handoff.md) for the latest verification and the [implementation plan](implementation-plan.md) for phase criteria.
