# singlebarrellabs-site

Website for Single Barrel Labs, served at the uniform resource locator (URL)
<https://singlebarrellabs.com>.

Static HyperText Markup Language (HTML) and Cascading Style Sheets (CSS)
with one small inline script for the mobile menu. No build step, no
dependencies, no framework.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | Homepage |
| `open-source/index.html` | Open-source project list (generated) |
| `teardown/index.html` | Free 20-minute review offer (URL at `/teardown/`) |
| `privacy/index.html` | Privacy policy (policy URL for ad lead forms) |
| `styles.css` | Design tokens and components |
| `scripts/sync-projects.mjs` | Regenerates the project list from GitHub |
| `scripts/check-site.mjs` | Checks shared page furniture and acronyms |
| `data/projects.json` | Copy, ordering, exclusions for the project list |
| `assets/` | Brand artwork, fonts, favicons, social preview |
| `sitemap.xml`, `robots.txt`, `CNAME` | Search config and custom domain |

## Local preview

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` directly also works,
though absolute asset paths resolve best over HTTP.

## Checks and sync

```sh
node scripts/check-site.mjs
GITHUB_TOKEN=$(gh auth token) node scripts/sync-projects.mjs
GITHUB_TOKEN=$(gh auth token) node scripts/sync-projects.mjs --dry-run
```

Commit the regenerated `open-source/index.html` and `index.html` when the
project list changes.

## Docs

- [CONTRIBUTING.md](CONTRIBUTING.md): brand usage, design tokens, page rules,
  accessibility.
- [docs/PROJECTS.md](docs/PROJECTS.md): project list markers, configuration,
  layout, acronym check, deploy workflow.
- [AGENTS.md](AGENTS.md): repository layout, commands, and traps.
