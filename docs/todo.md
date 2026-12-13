# Bago I-post — Release checklist

## Editor

- [x] Separate shared layout, editor components and reusable shadcn controls.
- [x] Add the inset workspace, responsive header, and Privacy and How it works dialogs.
- [x] Test local profile loading, mode changes, stale results, match selection and dialog focus in desktop and emulated mobile Chromium.
- [ ] Test clipboard denial, literal keyword fragments and per-mode link settings.
- [ ] Check mobile paste, selection and copy on physical devices. Review zoom, screen-reader announcements and long drafts.

## First community release

- [ ] Review the El PatronHUB profile with admins and agree on distribution. Confirm link, outside-share, QR and bracketed-link policies.
- [ ] Set up CI and Git hooks for the [development checks](development.md#local-workflow).
- [ ] Confirm the hosting origin, cache behavior and launch metadata, including the social preview.
- [ ] Verify the deployed build before sharing it with members. Keep analytics decisions separate from the launch.

See the [handoff](handoff.md) for the latest verification and the [implementation plan](implementation-plan.md) for phase criteria.
