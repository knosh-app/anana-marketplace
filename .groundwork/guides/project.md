# Project context

This repository owns the public first-party AnanaScript extension catalogue and release packages. The product source is in the sibling `../anana` checkout. Do not edit that checkout as part of marketplace-only work.

## Tooling and source

- Release tooling uses Bun and built-in modules, with no installed dependencies.
- Extension source lives under `extensions/<name>/`, with `manifest.json` and `main.ana`.
- `scripts/build-release.ts` validates the standalone wire contract, creates packages and the complete marketplace index, and hashes the exact output bytes.
- `scripts/release-assets.ts` writes JSON asset bytes and SHA-256 checksums to a fresh output directory.
- Generated release assets live under ignored `dist/`. Commit source and reusable verification metadata.
- The [distribution decision](../decisions/release-distribution.md) records the server-mediated HTTPS download model.

## Release packaging

Run `groundwork verify release-assets` after the implementation batch is complete. Its driver, `.groundwork/scripts/verify-release.ts`, builds into the run's external evidence directory, then checks the actual files against the standalone wire format, source manifest and source text, index metadata and digests, version-pinned URLs, and checksums. Inspect `package-report.json` and the generated assets in that run.

The reusable driver is standalone. It does not import the private product repository or parse/execute AnanaScript. A maintainer can also run `bun run build v1.0.0` followed by `bun run verify:release v1.0.0` to stage and verify `dist/v1.0.0/` for publication. Reuse those exact bytes for the authoritative product-schema/analyzer check and upload.

The GitHub workflow is manual-only and builds artifacts. It does not publish. Full product validation remains a release requirement even when standalone packaging passes.

## Verification boundaries

Complete implementation before running the selected batch. Use the actual Anana schemas and analyzer for package and source compatibility. Source inspection alone cannot establish that a package installs, that a Scene renders correctly, or that state survives reopening.

Product verification must reuse the user's existing app, server, backend, login, and data. Coordinate it with the product owner. Inspect the ready-state Budget Planner at desktop and narrow widths in light and dark themes. Check typed field edits, remaining budget, over-budget state, zero budget, reset, and persisted values.

Release publication requires the complete implementation and selected validation batch to pass. Keep the specific verification run ID and inspect its evidence before publishing. A generated package or a successful upload does not establish end-to-end installation behavior.
