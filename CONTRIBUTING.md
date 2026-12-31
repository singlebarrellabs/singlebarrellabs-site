# Contributing

Rules for changing the site's visual identity and shared page furniture.

## Brand usage

The emblem is approved artwork. Do not redraw, recolor, trace, stretch, or
regenerate it. The site uses:

- `assets/brand/lockup-dark.png` — horizontal lockup for the charcoal header
  and footer.
- `assets/brand/emblem.webp` — the master emblem, used decoratively in the
  hero and as the mobile header mark.

The tab icons use a reduced glyph of the mark: `{ • }` in
`assets/favicon-16.png` and `{ [ • ] }` in `assets/favicon-32.png`.
`assets/apple-touch-icon.png` uses the full emblem. See `index.html` for where
each asset is referenced.

Source of truth for the full kit: the internal brand kit.

## Design tokens

Tokens are defined once at the top of `styles.css` (`:root`): brand colours,
ink and surface neutrals, rules, accent and focus colours, type scale, spacing,
container width, radii, and card shadow. Transitions and animations are defined
on the components that use them and respect `prefers-reduced-motion`.

Typography is Inter from `assets/fonts/inter-latin-var.woff2`, declared in
`styles.css` as one variable file covering weights 100 to 900.
`font-optical-sizing: auto` is set on `body` and on `h1`, `h2`, and `h3`.

Text is charcoal on ivory and light on charcoal. `--copper` and `--copper-deep`
set accents and primary buttons; `--copper-deep` is the accent and focus colour
on light surfaces.

## Editing pages

Each page carries a hand-copied header and footer. For the fields the check
compares, edit all four pages together or `node scripts/check-site.mjs` fails.
The check compares the footer tagline, contact block, and legal line, and the
primary-nav link labels and targets across pages. It also requires a booking
link and a privacy link (`/privacy/` on every page except the privacy page),
the copyright year markup (`<span id="year">` plus the script that updates
`#year`), no placeholder text, and no unexpanded acronyms (see
[docs/PROJECTS.md](docs/PROJECTS.md#checks-and-deploy)). It does not compare
the full header or footer.

## Accessibility

Semantic landmarks, skip link, visible focus rings, 44px minimum tap targets,
and `prefers-reduced-motion` support. Text and UI colours are defined in
`styles.css`; the design targets Web Content Accessibility Guidelines (WCAG)
2.x level AA contrast. No automated contrast audit runs in this repository.
