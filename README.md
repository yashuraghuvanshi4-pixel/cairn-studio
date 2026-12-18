<div align="center">

<img src="assets/favicon.svg" alt="Cairn Logo" width="56" height="56" />

# Cairn

**Calm client portals, interactive proposals, and invoicing for independent design studios.**

A self-initiated web design portfolio project combining an **editorial SaaS landing page**, a **living Design System**, and a **WCAG 2.2 AA verified UX Case Study** — built with zero frameworks.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0F5C4A?style=for-the-badge)](https://yashuraghuvanshi4-pixel.github.io/cairn-studio/)
[![Accessibility](https://img.shields.io/badge/WCAG%202.2-AA%20%2F%20AAA%20Verified-0F5C4A?style=for-the-badge)](#accessibility-audit)
[![Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20ES6-141615?style=for-the-badge)](#tech-stack)
[![License](https://img.shields.io/badge/License-MIT-A23F1F?style=for-the-badge)](LICENSE)

<br />

<img src="docs/screenshots/landing-light.png" alt="Cairn Landing Page — Light Mode" width="100%" />

</div>

---

## Why This Project Exists

Generic clones rarely stand out in web design interviews. **Cairn** is designed around the three artifacts hiring managers actually evaluate for Web Designer, UI/UX Designer, and Design Engineer roles:

1. **Conversion-Focused SaaS Landing Page (`index.html`)** — Editorial hierarchy, interactive product preview, dynamic proposal scope calculator, billing toggle, FAQ accordion, and accessible trial modal.
2. **Living Interactive Design System (`design-system.html`)** — Semantic Light/Dark CSS tokens (click any swatch to copy `var(...)`), fluid typography scale, spacing grid, elevation system, UI component states, and a **real-time W3C WCAG contrast checker**.
3. **End-to-End UX Case Study (`case-study.html`)** — Problem statement, measurable craft priorities, SVG information architecture progression, visual/type rationale, exact contrast audit table, and reflection.

---

## Previews

<table>
  <tr>
    <td width="50%" align="center">
      <strong>Dark Theme</strong><br /><br />
      <img src="docs/screenshots/landing-dark.png" alt="Cairn Landing Page in Dark Mode" />
    </td>
    <td width="50%" align="center">
      <strong>Mobile Responsive (390px)</strong><br /><br />
      <img src="docs/screenshots/landing-mobile-preview.png" alt="Cairn Mobile Responsive Preview" width="280" />
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <strong>Living Design System</strong><br /><br />
      <img src="docs/screenshots/design-system-light.png" alt="Cairn Design System Token Explorer" />
    </td>
    <td width="50%" align="center">
      <strong>UX Case Study</strong><br /><br />
      <img src="docs/screenshots/case-study.png" alt="Cairn UX Case Study Page" />
    </td>
  </tr>
</table>

---

## Key Features

- **Interactive Browser Mockup** — Switch between *Client Portal*, *Proposal*, and *Invoice* tabs with full keyboard navigation (`ArrowLeft` / `ArrowRight` / `Home` / `End`).
- **One-Click Milestone Approval & Reply Thread** — Approve the checkout deliverable live to watch the status badge and progress bar animate from `67%` to `100%`, or post a mock client feedback note.
- **Dynamic Proposal Scope Calculator** — Toggle optional add-ons to recalculate the estimate and 50% deposit in real time.
- **Monthly / Annual Billing Toggle** — Clean segmented control that updates all pricing tiers and annual summary notes smoothly.
- **Light & Dark Theme System** — Respects `prefers-color-scheme`, persists selection in `localStorage`, and avoids flash-of-incorrect-theme on load.
- **Live WCAG Contrast Checker** — Computes exact relative luminance ratios client-side across both themes and reports AA Normal, AA Large, and AAA compliance.
- **Design Token Exporter & Scrollspy** — Export the active theme as CSS variables, JSON, or Tailwind config (copy or download), with automatic active sidebar highlighting and copyable HTML component snippets.
- **Branded 404, SEO & Web Manifest** — Custom `404.html`, Open Graph/Twitter cards, `sitemap.xml`, `robots.txt`, and `manifest.webmanifest`.
- **Zero-Dependency Accessibility** — Skip-to-content link, visible `:focus-visible` rings, semantic landmarks, modal focus restoration, form validation, and `prefers-reduced-motion` support.

---

## Accessibility Audit

Every primary text, button, and status badge pairing is mathematically verified against the W3C relative luminance contrast formula in both Light and Dark themes:

| Token Pair | Light Ratio | Dark Ratio | WCAG Grade |
| --- | :---: | :---: | :---: |
| Primary Text / Background | `17.38:1` | `17.04:1` | **AAA** |
| Secondary Text / Surface | `7.78:1` | `8.71:1` | **AAA** |
| Muted Text / Background | `5.57:1` | `6.87:1` | **AA** |
| Brand Button Text / Fill | `7.92:1` | `8.57:1` | **AAA** |
| Accent Badge / Soft Tint | `5.48:1` | `5.29:1` | **AA** |
| Brand Badge / Soft Tint | `6.81:1` | `6.20:1` | **AA** |
| Warning Badge / Soft Tint | `5.81:1` | `6.92:1` | **AA** |
| Danger Badge / Soft Tint | `6.37:1` | `5.56:1` | **AA** |

---

## Tech Stack

- **HTML5** — Semantic landmarks, accessible forms, ARIA tab/dialog/accordion patterns
- **CSS3** — Custom properties (design tokens), fluid `clamp()` typography, CSS Grid (12-column bento layout), Flexbox, smooth motion with reduced-motion fallbacks
- **Vanilla JavaScript (ES6+)** — Modular zero-dependency interactions and real-time luminance math
- **Typography** — `Plus Jakarta Sans` (UI), `Instrument Serif` italic (editorial display accent), `JetBrains Mono` (tabular metrics & tokens)
- **Deployment** — GitHub Pages (branch `main`, zero build step)

---

## Project Structure

```text
cairn-studio/
├── index.html                  # SaaS landing page with interactive portal, pricing & FAQ
├── design-system.html          # Living token explorer, exporter, snippets & WCAG checker
├── case-study.html             # UX/UI case study, IA diagram & contrast audit table
├── 404.html                    # Custom branded error page
├── manifest.webmanifest        # Web app manifest for install/share polish
├── robots.txt                  # Search crawler rules
├── sitemap.xml                 # Sitemap pointing to live GitHub Pages routes
├── css/
│   ├── tokens.css              # Light & dark semantic variables (colors, type, space, radii)
│   ├── base.css                # Reset, skip link, focus rings, fluid typography helpers
│   ├── components.css          # Header, drawer, buttons, badges, tabs, accordion, modal
│   └── pages.css               # Page-specific layouts & responsive breakpoints
├── js/
│   ├── main.js                 # Core interactions, comments, accessibility & validation
│   └── design-system.js        # Swatches, token exporter, scrollspy & W3C contrast math
├── assets/
│   └── favicon.svg             # Custom Cairn brand mark
├── docs/
│   └── screenshots/            # Desktop (light/dark), mobile, design system & case study shots
├── CHANGELOG.md
├── CONTRIBUTING.md
└── LICENSE
```

---

## Run Locally

No package installation or bundler required.

```bash
# 1. Clone the repository
git clone https://github.com/yashuraghuvanshi4-pixel/cairn-studio.git
cd cairn-studio

# 2. Serve locally with Python (or open index.html directly)
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

---

## Customization

1. **Brand colors & theme tokens** — Edit `css/tokens.css` (`:root` for light mode and `[data-theme="dark"]` for dark mode). Every page and the live contrast checker update automatically.
2. **Typography** — Swap Google Fonts links in the HTML `<head>` and update `--font-sans`, `--font-serif`, and `--font-mono` in `css/tokens.css`.
3. **Copy & pricing** — Adjust plan prices via `data-monthly` and `data-annual` attributes directly on `index.html`.

---

## Note

Cairn is a self-initiated fictional SaaS product concept created for portfolio demonstration. Client names, invoices, and personas shown inside the previews are sample placeholders.

---

## License

Released under the [MIT License](LICENSE). Built by **Yashu Raghuvanshi**.
