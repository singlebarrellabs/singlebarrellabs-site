# Contributing

Rules for changing the site's visual identity and shared page furniture.

## Brand usage

The emblem is approved artwork. Do not redraw, recolor, trace, stretch, or
regenerate it. The site uses:

- `assets/brand/lockup-dark.png` — horizontal lockup for the charcoal header
  and footer. Derived from `SBL_Horizontal_Transparent_For_Dark` in the brand
  kit, trimmed of transparent padding only.
- `assets/brand/emblem.webp` — the approved master emblem, used decoratively in
  the hero and as the mobile header mark.

The favicon is the one exception to using the emblem. At 16px the emblem's
ticks, brackets, and barrel collapse into an indistinct smudge, so the tab icon
uses a reduced glyph built from the mark's own structure: `{ • }` at 16px, and
`{ [ • ] }` at 32px. It is a legibility stand-in, not a redraw, and it is used
nowhere except the browser tab. `apple-touch-icon.png` keeps the real emblem.

Source of truth for the full kit: the private `brand-assets` repository.

## Design tokens

Tokens are defined once at the top of `styles.css` (`:root`): brand colours,
ink and surface neutrals, rules, accent and focus colours, type scale, spacing,
container width, radii, and card shadow. Transitions and animations are defined
on the components that use them and respect `prefers-reduced-motion`.

Typography is Inter, one variable file covering the full weight range. Optical
sizing is left automatic (`font-optical-sizing: auto`), so display sizes render
at Inter's display optical size — the "Inter Display" cut of the same typeface.

Headings use charcoal on ivory and ivory on charcoal. Copper is reserved for
accents and primary actions; `--copper-deep` is the accessible text colour on
ivory surfaces.

## Editing pages

Each page carries a hand-copied header and footer. Edit all four pages together
or `node scripts/check-site.mjs` fails. The check covers footer tagline, contact
block, and legal line, primary nav labels and targets, booking link, privacy
link, copyright year (`<span id="year">` plus the script that updates `#year`),
placeholder text, and acronyms (see [docs/PROJECTS.md](docs/PROJECTS.md#checks-and-deploy)).

## Accessibility

Semantic landmarks, skip link, visible focus rings, 44px minimum tap targets,
`prefers-reduced-motion` support, and AA contrast for all text and UI edges.
