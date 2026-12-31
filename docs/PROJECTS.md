# Open-source project list

The cards on `/open-source/` and the footer repository links are generated from
the public repositories of the `singlebarrellabs` org, so a new eligible public
repository appears on the site without a HyperText Markup Language (HTML) edit.
Archived and forked repositories, the configured site repository (`siteRepo`),
and names in `exclude` are skipped; see [Configuration](#configuration).

## Markers

Two marker pairs delimit the generated regions — the cards in
`open-source/index.html`, the footer links in `index.html`:

```html
<!-- projects:start -->        … cards …        <!-- projects:end -->
<!-- projects-footer:start --> … links …        <!-- projects-footer:end -->
```

Each file must contain exactly one pair, or the sync fails. The target for the
cards is `gridPage` in `data/projects.json`.

## Configuration

`data/projects.json` is the overlay:

| Key | Effect |
| --- | --- |
| `org` | Organization to list (default `singlebarrellabs`) |
| `siteRepo` | Excluded automatically (default `singlebarrellabs-site`) |
| `gridMax` | Card count before single-row layout (default `6`) |
| `gridPage` | File that receives the cards (`open-source/index.html`) |
| `exclude` | Repositories to leave off the page |
| `order` | Names first, in this order; the rest alphabetically |
| `overrides` | Per-repository `kicker`, `copy`, and `license` |

Curated `copy` wins over the GitHub description; anything not overridden uses
the repository's own description, language, and detected licence. Text from the
application programming interface (API) is escaped, while `copy` and `kicker`
in `data/projects.json` are trusted HTML — so `&middot;` and inline `<code>`
are allowed there.

Archived and forked repositories are skipped. Without an override, a repository
with no description gets a generic line and a warning in the workflow log. The
sync fails when an `order` or `overrides` key names a repository missing from
the generated list and not listed in `exclude`.

## Layout behavior

Past `gridMax` repositories the list stops being a grid and becomes one
horizontal row with native scrolling (`scroll-snap-type: x proximity`). It is
still HTML with no JavaScript: every card is in the document, the next card
peeks past the right edge as the affordance, and the row is focusable
(`tabindex="0"`, `role="region"`) so Safari and Firefox users can pan it from
the keyboard. At or below `gridMax`, cards render in the grid (three columns
from 56rem width up).

## Sync locally

Sync writes `open-source/index.html` and the footer links in `index.html`.
Commit both generated files when the list changes.

```sh
GITHUB_TOKEN=$(gh auth token) node scripts/sync-projects.mjs
GITHUB_TOKEN=$(gh auth token) node scripts/sync-projects.mjs --dry-run
```

`--dry-run` prints the generated HTML to standard output without writing files.

## Checks and deploy

The same check refuses an acronym the reader would have to guess. Each page
gets an allowlist in `ACRONYM_ALLOWED`: `all` applies to every page (currently
`AI` and `LLC`), and `open-source/index.html` adds `MCP` (Model Context
Protocol), `OAuth` (an open authorization protocol), `PCB` (printed circuit
board), `SMT` (surface-mount technology), and `VS` (Visual Studio Code). An
abbreviation either appears there with a reason, or it is expanded in the
page's own text. `MIT` passes only as "MIT license". A new
abbreviation fails the build until someone decides which it is. Only visible
text is checked: comments, scripts, styles, tags, and attributes are stripped
first.

The deploy workflow (`.github/workflows/deploy.yml`) runs on pushes to `main`
and on manual dispatch. It checks out the repository, configures Pages, sets up
Node 22, runs `node scripts/sync-projects.mjs` with the workflow's
`GITHUB_TOKEN`, then runs `node scripts/check-site.mjs`. It removes any
`github-pages` artifact left by an earlier attempt in the same run, uploads the
repository root as the Pages artifact, and deploys it. The artifact cleanup
keeps re-runs working because `upload-pages-artifact` does not overwrite an
artifact with the same name.

The check is what stops a page shipping with a footer that disagrees with the
others. The published page is therefore plain static HTML — nothing is fetched
in the browser. The committed HTML keeps the last generated cards inside the
markers, so a local preview and a failed sync both leave the page intact.
