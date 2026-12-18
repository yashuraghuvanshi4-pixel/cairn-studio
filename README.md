# Cairn

A responsive client portal web app concept built with plain HTML, CSS custom properties, and vanilla JavaScript. Includes a landing page with interactive UI previews, a token-based Design System page with a live WCAG contrast checker and exporter, and a short UX case study.

**Live demo:** https://yashuraghuvanshi4-pixel.github.io/cairn-studio/

![Cairn landing page in light mode](docs/screenshots/landing-light.png)

## What's inside

- **Landing page (`index.html`)** — Product overview, interactive browser preview (`Client Portal`, `Proposal`, and `Invoice` tabs), live milestone approval button, reply note composer, add-on scope calculator, monthly/annual billing toggle, FAQ accordion, and trial modal.
- **Design System (`design-system.html`)** — Light/Dark theme tokens (click any swatch to copy `var(...)`), type scale, 4px spacing grid, shadows, button/badge/form states with copyable HTML snippets, sidebar scrollspy, real-time WCAG 2.2 contrast checker, and a token exporter (**CSS**, **JSON**, and **Tailwind**).
- **Case Study (`case-study.html`)** — Problem notes, layout flow diagram, visual/type choices, and the measured contrast ratios for both themes.
- **Custom 404 & metadata** — Branded `404.html`, Open Graph tags, `manifest.webmanifest`, `robots.txt`, and `sitemap.xml`.

## Screenshots

| Dark theme | Mobile (390px) |
| :---: | :---: |
| ![Dark mode](docs/screenshots/landing-dark.png) | <img src="docs/screenshots/landing-mobile-preview.png" alt="Mobile view" width="260" /> |

| Design System | Case Study |
| :---: | :---: |
| ![Design System](docs/screenshots/design-system-light.png) | ![Case Study](docs/screenshots/case-study.png) |

## Contrast ratios

Measured with the W3C relative luminance formula across light and dark modes:

| Pair | Light | Dark | Grade |
| --- | :---: | :---: | :---: |
| Primary text / background | `17.38:1` | `17.04:1` | AAA |
| Secondary text / surface | `7.78:1` | `8.71:1` | AAA |
| Muted text / background | `5.57:1` | `6.87:1` | AA |
| Brand button text / fill | `7.92:1` | `8.57:1` | AAA |
| Accent badge / soft tint | `5.48:1` | `5.29:1` | AA |
| Brand badge / soft tint | `6.81:1` | `6.20:1` | AA |
| Warning badge / soft tint | `5.81:1` | `6.92:1` | AA |
| Danger badge / soft tint | `6.37:1` | `5.56:1` | AA |

## Folder structure

```text
cairn-studio/
├── index.html
├── design-system.html
├── case-study.html
├── 404.html
├── manifest.webmanifest
├── robots.txt
├── sitemap.xml
├── css/
│   ├── tokens.css        # light & dark CSS variables
│   ├── base.css          # reset, skip link, focus rings, type helpers
│   ├── components.css    # navbar, buttons, badges, tabs, modal, accordion
│   └── pages.css         # page layouts & responsive rules
├── js/
│   ├── main.js           # tabs, portal notes, pricing toggle, modal, reveals
│   └── design-system.js  # swatches, contrast checker, token exporter, snippets
├── assets/favicon.svg
├── docs/screenshots/
├── CHANGELOG.md
└── CONTRIBUTING.md
```

## Run locally

No build tools or dependencies needed:

```bash
git clone https://github.com/yashuraghuvanshi4-pixel/cairn-studio.git
cd cairn-studio
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser.

## Author

Built by **Yash pal Singh** — feel free to open an issue or PR if you spot anything to improve.
