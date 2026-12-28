# Verification record

Verification date: 2026-12-23

Target versions:

* Desktop: Obsidian 1.16.2 public
* Minimum: Obsidian 1.13.7

Operating system: Ubuntu 26.04.1 LTS, x64, running the official Obsidian Linux builds without a visible window

Toolchain:

* Node.js 22.22.1 and npm 9.2.0 (the package declares Node.js 24 and npm 11, which CI uses)
* Style Settings: 1.0.9, the current public release used by the disposable verification vault

## Repository verification

The repository checks are:

```text
npm ci --ignore-scripts --no-audit --no-fund
npm run build
npm run validate
npm run test
npm run lint
git diff --exit-code -- theme.css
```

The validation suite checks the manifest/version contract, deterministic generated CSS, current Style Settings metadata and live CSS references, token consumption, default light/dark contrast, current-version selectors and fixtures, embedded fonts, forbidden remote assets, deprecated Obsidian color helpers, valid callout colors, no `!important`, no `:has()`, and synchronized `theme.css`.

## Runtime matrix

The disposable vault is under `test/vault/`. The content fixtures are under `test/fixtures/` and the manual checklist is `test/runtime/RUNTIME_CHECKLIST.md`.

The required visual matrix is:

* Dark × Reading, Live Preview, Source
* Light × Reading, Live Preview, Source
* Reference, Neutral, and High contrast presets
* Compact interface, hidden ribbon, enterprise-hand, enterprise-paper, enterprise-wide, enterprise-narrow, enterprise-dense, and enterprise-no-title-stroke
* Phone portrait, phone landscape, tablet-sized, and desktop viewports

Core surfaces to exercise include workspace splits and tabs, navigation and search panels, command palette, menus, suggestions, notifications, prompts, modals, tooltips, the new Settings window/search, form controls, properties, Reading/Live Preview tables, image resizing/lightbox, Bases, Canvas, Graph, status bar, ribbon, and titlebar.

## Results on 2026-12-23

The theme was loaded in the actual application with a copy of the disposable vault and Style Settings enabled.

* Obsidian 1.16.2 and 1.13.7, dark and light: fixture notes 01 to 08 in Reading view and Live Preview, Settings, command palette, Bases table, and Canvas.
* Obsidian 1.16.2 only, dark and light: colored highlights, Bases Kanban, file explorer, search, notices, and tooltips.
* Obsidian 1.16.2 phone emulation at 390 by 844, dark and light: callouts, properties, links and highlights, and Settings.

* Obsidian 1.16.2 dark mode: measured contrast of visible text in Reading view, Live Preview, Source mode, sidebars, search, Graph, Bases, Canvas, Settings, menus, prompts, the delete dialog, and the Neutral and High contrast presets. All visible text measured at least 4.5:1. Graph labels are drawn on a canvas and were checked by eye.

On 2026-12-28, these corrections were checked in Obsidian 1.16.2, in dark and light, and in phone emulation at 390 by 844:

* The title of a note has room above it, also in a pane without a header.
* Checkboxes are square, in notes, properties and settings.
* Fields for a date with a time and folder pickers have the same border as other fields.
* Headings and rows of settings start in one line on a desktop. On a phone, Obsidian's own distances fit its rounded cards.

Not covered: physical mobile devices, light mode in Source mode and Graph, the presets in light mode, and individual Style Settings controls.

Obsidian 1.16.2 does not apply a theme until the vault trust prompt is answered. Both answers load the theme.

## Accessibility results

The automated default-palette contrast check covers primary, muted, faint, link, hover, success, warning, danger, CTA text/background, focus, and selected-navigation states in both modes. It also verifies that the High contrast preset improves the changed surface/text pair. The CSS preserves `:focus-visible`, uses a minimum configurable focus ring, avoids color-only task state, and limits reduced-motion changes to Enterprise-authored decoration and link transitions.

Actual application screenshots belong in `screenshots/enterprise-dark.png`, `screenshots/enterprise-light.png`, and `screenshot.png` (512×288) after the desktop runtime pass. The checklist records each Style Settings control, font-family override, computed variable change, reset, and responsive check.

Support statement: Enterprise requires Obsidian 1.13.7 or later and does not support earlier releases.
