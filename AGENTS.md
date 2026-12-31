# AGENTS.md

Static website for Single Barrel Labs, served at singlebarrellabs.com: homepage,
free-review offer, privacy policy, and the generated open-source project list.
Global OpenCode rules apply in addition to this file.

## Layout

- `index.html`: homepage; `open-source/index.html`: project list;
  `teardown/index.html`: free-review offer; `privacy/index.html`: privacy
  policy. Each page has a hand-copied header and footer.
- `styles.css`: design tokens and components.
- `scripts/sync-projects.mjs`: rewrites the generated project cards and footer
  links between marker comments.
- `scripts/check-site.mjs`: fails when shared footer blocks, primary-nav links,
  copyright, or acronym allowlists drift between pages.
- `data/projects.json`: ordering, exclusions, and copy overrides for the list.
- `assets/`: approved brand artwork, fonts, favicons.
- Repo root: `CNAME`, `sitemap.xml`, `robots.txt`.

## Commands

No build step, dependencies, or test framework.

```bash
GITHUB_TOKEN=$(gh auth token) node scripts/sync-projects.mjs
node scripts/check-site.mjs
python3 -m http.server 8000
```

Run both scripts and commit the regenerated `open-source/index.html` and
`index.html` when the list changes.

## Traps

- Push to `main` deploys: the workflow runs `sync-projects.mjs`,
  `check-site.mjs`, then publishes GitHub Pages. A failed step stops deploy.
- Header, footer, and copyright are copied into every page.
  `scripts/check-site.mjs` compares only selected fields (footer tagline,
  contact block, legal line, and primary-nav links); edit all four pages
  together for those fields or the check fails.
- Every acronym in visible text must be expanded or listed in `ACRONYM_ALLOWED`
  with a reason. `MIT` passes only as "MIT license".
- The generated regions are delimited by `projects:start`/`projects:end` and
  `projects-footer:start`/`projects-footer:end` markers; keep them intact.
- The emblem is approved artwork; do not redraw, recolor, trace, or stretch it.
