#!/usr/bin/env node
/**
 * Checks the parts of the site that are copied by hand into every page.
 *
 *   node scripts/check-site.mjs
 *
 * Four standalone HTML files share a header, a footer and a handful of details.
 * A review of a diff cannot see drift in those, because the copied block looks
 * identical on both sides of the change. This compares the copies against each
 * other and fails when they disagree.
 *
 * Exits non-zero on any mismatch, so the deploy stops before publishing pages
 * that contradict each other.
 */

import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const PAGES = [
  "index.html",
  "teardown/index.html",
  "privacy/index.html",
  "open-source/index.html",
];

const failures = [];

function fail(message) {
  failures.push(message);
}

/** Collapse whitespace so indentation differences are not reported as drift. */
function norm(value) {
  return String(value).replace(/\s+/g, " ").trim();
}

function between(html, start, end) {
  const i = html.indexOf(start);
  if (i === -1) return null;
  const from = i + start.length;
  const j = html.indexOf(end, from);
  if (j === -1) return null;
  return html.slice(from, j);
}

/** Every `<a>` inside a named block, as normalised text plus href. */
function linksIn(html, startMarker, endMarker) {
  const block = between(html, startMarker, endMarker);
  if (block === null) return null;
  const out = [];
  for (const m of block.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
    // "/#approach" and "#approach" are the same destination. The homepage uses
    // the short form because it is already there; the other pages use the long
    // one. Comparing them raw would report drift that is not there.
    const href = (/href="([^"]*)"/.exec(m[1])?.[1] ?? "").replace(/^\/(?=#)/, "");
    const label = norm(m[2].replace(/<[^>]+>/g, ""));
    out.push(`${label} -> ${href}`);
  }
  return out;
}

/** Compare one extracted value across pages and report the ones that differ. */
function agree(name, perPage) {
  const missing = perPage.filter(([, value]) => value === null).map(([file]) => file);
  if (missing.length) {
    fail(`${name}: not found in ${missing.join(", ")}`);
    return;
  }
  const values = perPage.map(([, value]) => value);
  const first = JSON.stringify(values[0]);
  const differing = perPage.filter(([, value]) => JSON.stringify(value) !== first);
  if (differing.length) {
    const detail = perPage
      .map(([file, value]) => `    ${file}: ${JSON.stringify(value)}`)
      .join("\n");
    fail(`${name}: pages disagree\n${detail}`);
  }
}

const pages = [];
for (const file of PAGES) {
  pages.push([file, await readFile(path.join(ROOT, file), "utf8")]);
}

// 1. The copyright year must be a live value on every page, not a typed number.
for (const [file, html] of pages) {
  if (!/<span id="year">\d{4}<\/span>/.test(html)) {
    fail(`${file}: copyright year is not wrapped in <span id="year">`);
  }
  if (!/getElementById\("year"\)/.test(html)) {
    fail(`${file}: no script updates #year, so the copyright year will go stale`);
  }
}

// 2. Shared footer blocks must be identical.
agree(
  "footer tagline",
  pages.map(([file, html]) => {
    const brand = between(html, '<div class="footer-brand">', "</div>");
    return [file, brand === null ? null : norm(brand.replace(/<[^>]+>/g, ""))];
  }),
);

agree(
  "footer contact block",
  pages.map(([file, html]) => {
    const block = between(html, '<div class="footer-contact">', "</div>");
    return [file, block === null ? null : norm(block)];
  }),
);

agree(
  "footer legal line",
  pages.map(([file, html]) => {
    const block = between(html, '<div class="footer-legal">', "</div>");
    return [file, block === null ? null : norm(block)];
  }),
);

// 3. Primary nav must carry the same labels and the same call to action.
agree(
  "primary nav links",
  pages.map(([file, html]) => [
    file,
    linksIn(html, '<nav class="nav" id="primary-nav"', "</nav>"),
  ]),
);

// 4. Every page must offer the same way in.
agree(
  "booking link",
  pages.map(([file, html]) => [
    file,
    new Set(
      [...html.matchAll(/href="(https:\/\/calendar\.app\.google\/[^"]*)"/g)].map(
        (m) => m[1],
      ),
    ).size === 0
      ? null
      : [...new Set([...html.matchAll(/href="(https:\/\/calendar\.app\.google\/[^"]*)"/g)].map((m) => m[1]))],
  ]),
);

// 5. The privacy policy has to be reachable from every page.
for (const [file, html] of pages) {
  if (file === "privacy/index.html") continue;
  if (!/href="\/privacy\/"/.test(html)) {
    fail(`${file}: no link to /privacy/`);
  }
}

// 6. Nothing may ship with a placeholder left in it.
for (const [file, html] of pages) {
  const live = html.replace(/<!--[\s\S]*?-->/g, "");
  for (const placeholder of ["TODO", "FIXME", "Lorem ipsum", "Project name", "XXX"]) {
    if (live.includes(placeholder)) {
      fail(`${file}: placeholder text "${placeholder}" is visible on the page`);
    }
  }
}

if (failures.length) {
  console.error(`check-site: ${failures.length} problem(s)\n`);
  for (const failure of failures) console.error(`  ${failure}\n`);
  process.exit(1);
}

console.log(`check-site: ${PAGES.length} pages agree`);
