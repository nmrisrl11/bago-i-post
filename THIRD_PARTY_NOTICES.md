# Third-party notices

The [MIT License](LICENSE) covers Bago I-post's original software and associated documentation. Third-party code, fonts, and agent skills retain their upstream terms. Keep the relevant notices with redistributed copies.

## App components and fonts

| Material                                   | License and notice                                               |
| ------------------------------------------ | ---------------------------------------------------------------- |
| Source components adapted from shadcn/ui   | [MIT](public/licenses/shadcn-ui.txt)                             |
| jsQR 1.4.0 (inline QR verification worker) | [Apache License 2.0](public/licenses/jsqr.txt)                   |
| Instrument Sans                            | [SIL Open Font License 1.1](public/licenses/instrument-sans.txt) |
| IBM Plex Mono                              | [SIL Open Font License 1.1](public/licenses/ibm-plex-mono.txt)   |

Vite writes the notices for bundled dependencies to dist/licenses/dependencies.md. The build also includes the app license and the notices above in dist/licenses. Installed npm packages carry their own license terms.

## Project agent skills

| Material                                                   | License and notice                                                                                                                                                                                                                                       |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| shadcn                                                     | [MIT](public/licenses/shadcn-ui.txt)                                                                                                                                                                                                                     |
| break-ui, emil-design-eng, fix-layout-shift, mobile-native | [MIT](docs/licenses/emilkowalski-skills.txt)                                                                                                                                                                                                             |
| frontend-a11y                                              | [MIT](docs/licenses/ecc.txt)                                                                                                                                                                                                                             |
| frontend-design                                            | [Apache License 2.0](.agents/skills/frontend-design/LICENSE.txt)                                                                                                                                                                                         |
| vercel-react-best-practices                                | [MIT, as declared by the upstream skill](.agents/skills/vercel-react-best-practices/SKILL.md)                                                                                                                                                            |
| load-project-context and sync-and-push                     | Owner-maintained skills. The [pinned upstream repository](https://github.com/nmrisrl11/nmrisrl-skills/tree/38f5dfd6d5162b104b527d28ca128ea57c9b1ad9) supplies no explicit license. Confirm their publication terms before making this repository public. |

The [skills lockfile](skills-lock.json) records the exact sources and revisions. Keep private group profiles and underlying guide material out of any public release unless redistribution is approved.
