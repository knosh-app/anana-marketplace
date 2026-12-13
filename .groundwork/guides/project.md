# Project context

This repository owns the public first-party AnanaScript extension catalogue and release packages. The product source is in the sibling `../anana` checkout. Do not edit that checkout as part of marketplace-only work.

## Tooling and source

- Release tooling uses Bun and built-in modules, with no installed dependencies.
- Extension source lives under `extensions/<name>/`, with `manifest.json` and `main.ana`.
- `scripts/release-assets.ts` writes JSON asset bytes and SHA-256 checksums to a fresh output directory.
- Generated release assets live under ignored `dist/`. Commit source and reusable verification metadata.
- The [distribution decision](../decisions/release-distribution.md) records the server-mediated HTTPS download model.

## Verification boundaries

Complete implementation before running the selected batch. Use the actual Anana schemas and analyzer for package and source compatibility. Source inspection alone cannot establish that a package installs, that a Scene renders correctly, or that state survives reopening.

Product verification must reuse the user's existing app, server, backend, login, and data. Coordinate it with the product owner. Inspect the ready-state Budget Planner at desktop and narrow widths in light and dark themes. Check typed field edits, remaining budget, over-budget state, zero budget, reset, and persisted values.

Release publication requires the complete implementation and selected validation batch to pass. Keep the specific verification run ID and inspect its evidence before publishing. A generated package or a successful upload does not establish end-to-end installation behavior.
