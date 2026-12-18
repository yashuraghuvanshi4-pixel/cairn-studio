# Contributing

Thanks for checking out **Cairn**! Because this project is intentionally zero-dependency (HTML5, CSS3 custom properties, and Vanilla ES6+ JavaScript), contributing or customizing it is straightforward.

## Local Setup

```bash
git clone https://github.com/yashuraghuvanshi4-pixel/cairn-studio.git
cd cairn-studio
python3 -m http.server 8000
```

## Guidelines

- **Keep tokens centralized:** Add new colors, spacing, radii, or shadows inside `css/tokens.css` rather than hardcoding hex values inside page styles.
- **Maintain WCAG 2.2 AA contrast:** Check any foreground/background pairing using the live contrast checker at `design-system.html#contrast` in both Light and Dark themes (minimum `4.5:1` for normal text, `3:1` for large text).
- **Preserve keyboard & reduced-motion support:** Ensure interactive controls remain keyboard accessible with visible `:focus-visible` outlines and respect `@media (prefers-reduced-motion: reduce)`.
- **Check syntax before committing:** Run `node --check js/main.js && node --check js/design-system.js` after JavaScript edits.

## Pull Requests

1. Create a focused feature branch (`git checkout -b feat/your-change`).
2. Keep commits clear and concise (e.g., `fix: improve mobile tab bar spacing`).
3. Include before/after screenshots for visual changes.
