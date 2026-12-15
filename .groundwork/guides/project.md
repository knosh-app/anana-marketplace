# Project context

This repository owns the public first-party AnanaScript extension catalogue and release packages. The product source is in the sibling `../anana` checkout. Do not edit that checkout as part of marketplace-only work.

## Tooling and source

- Release tooling uses Bun and built-in modules, with no installed dependencies.
- Extension source lives under `extensions/<name>/`, with `manifest.json`, `main.ana`, and any relative `.ana` modules.
- `scripts/build-release.ts` includes all regular `.ana` files under each extension root, rejects symbolic links, sorts paths, validates the standalone v2 wire contract, creates packages and the complete schema 1 marketplace index, and hashes the exact output bytes.
- `scripts/release-assets.ts` writes JSON asset bytes and SHA-256 checksums to a fresh output directory.
- Generated release assets live under ignored `dist/`. Commit source and reusable verification metadata.
- The [distribution decision](../decisions/release-distribution.md) records the server-mediated HTTPS download model.
- The [module-package decision](../decisions/module-packages.md) records the v2 source-set contract, explicit API imports, and launch/picker authorization model.

## Release packaging

Run `groundwork verify release-assets` after the coordinated product and marketplace implementation batch is complete. Its driver, `.groundwork/scripts/verify-release.ts`, builds into the run's external evidence directory, then checks the actual files against the standalone wire format, source manifest, entry and complete source-file map, index metadata and digests, version-pinned URLs, and checksums. Inspect `package-report.json` and the generated assets in that run. Each package report lists its entry and included files.

The reusable driver is standalone. It does not import the private product repository or parse/execute AnanaScript. The selected catalogue tag is `v2.0.0`. A maintainer can also run `bun run build v2.0.0` followed by `bun run verify:release v2.0.0` to stage and verify `dist/v2.0.0/` for publication. Use one packaging output for product validation and upload. Do not rebuild between those steps.

The builder includes every extension directory. Catalogue `v2.0.0` carries Budget Planner `2.0.0` and Release Radar `2.0.0`. Both manifests require `ananascript-2`, catalogue `^2.0.0`, and protocol `1`. Bundles use schema `2` with `{ entry, files }` source; the catalogue remains schema `1`. Source paths are canonical portable package-relative paths, bounded to 1,024 characters. Valid Unicode names retain exact case and spelling without NFC normalization. Each package has at most 64 files, 100,000 characters per file, and 1 MiB of aggregate UTF-8 source. JSON assets have an 8 MiB byte limit. Previously published v1 assets remain immutable.

The GitHub workflow is manual-only and builds artifacts. It does not publish. Full product validation remains a release requirement even when standalone packaging passes.

## Verification boundaries

Complete implementation before running the selected batch. Use the actual Anana schemas and analyzer for package and source compatibility. Source inspection alone cannot establish that a package installs, that a Scene renders correctly, or that state survives reopening.

Product verification must reuse the user's existing app, server, backend, login, and data. Coordinate it with the product owner. Keep Anana source, tests and guides unchanged for marketplace-only work. Local verification may import its actual schemas and runtime through an explicit `ANANA_SOURCE_ROOT`; keep one-off drivers under this repository's ignored `.groundwork/tmp/`. Record the external source location and identity, package digest, fixture boundary and evidence. These local inputs are not part of the standalone public builder or its source snapshot.

Verify each changed extension's meaningful flow. Inspect its ready-state UI at desktop and narrow widths in light and dark themes. A Budget Planner change needs its typed edits, remaining balance, over-budget and zero-budget states, reset and persisted values checked. An unchanged Budget Planner does not require repeating that browser journey when another extension is added.

Release publication requires the complete implementation and selected validation batch to pass. Keep the specific verification run ID and inspect its evidence before publishing. A generated package or a successful upload does not establish end-to-end installation behavior.

## Release Radar

The [Release Radar decision](../decisions/release-radar.md) records the one-repository workflow. The [module-package decision](../decisions/module-packages.md) replaces its original grant model. Validate the exact built package with Anana's `extensionBundleSchema`, `extensionManifestSchema` and `validateExtensionBundle`. The latter runs the real analyzer with `scenePreferenceTypes`. Execute the complete source set with the supported catalogue and declared capabilities; preview mode denies host calls and cannot establish this workflow.

`main.ana` imports `./lib/release-helpers.ana`. Its `ReleaseHelpers` module exports `valid_repository`, `clip`, `label` and `clip_notes` directly, capturing the file-private `std.regex.replace` import. All four Scenes remain in `main.ana`; their names and persisted `ReleaseRadar.show` state name are unchanged. Budget Planner retains `BudgetPlanner.budget` and `BudgetPlanner.spent`. Product validation must use both packaged Release Radar files rather than extracting the entry alone.

Use a bounded runtime journey for List → Detail → Save Form → Reminder Form. Validate controlled `fetch_records` replies with the schema emitted by the actual source and Anana's `validateTypedValue`. Validate native reply shapes against the actual host catalogue. A stubbed `create_document` or `create_reminder` reply proves interpreter behavior only. Keep real native writes and fresh reads separate.

Coordinate product validation with the read-only Anana checkout and consume the preceding packaging check's exact package, index and packaging report. Record the commands, external source identity and local adapter inputs with their results. Local runtime and browser adapters belong to that coordinated validation environment; they are not public checks available in a fresh marketplace clone. This repository registers the standalone `release-assets` check for all packages.

The ordinary personal Scripts API can run the exact package source set before marketplace publication. Coordinate a fixture account and source-set input with the product owner, then publish its current draft for command listing. The source's repository fallback supports the library session's empty preference object. Reuse the existing local app and proxy; a missing backend, schema or proxy is a blocker, not permission to change setup.

Exercise the normal Scene command and native operations through that app. Launch once from an open document: that page and its subpages must be authorized for the declared actions under the current ACL. Launch without an open document: the extension must still open, and an explicit Save under document-picker choice must authorize the selected page and its subpages. Fresh page/content and reminder reads must confirm the saved child and requested reminder. Marketplace installation has no manual document/teamspace scope step. After public release, the normal marketplace review/install flow must confirm the manifest's repository preference and placement order; library execution does not cover installation or manifest configuration.

Prefer one real local journey. If it is unavailable, the exported Scene HTTP fixture can exercise the exact source's browser Worker and UI, with that boundary stated. The fixture supplies empty preferences, so it cannot establish configured-preference propagation unchanged. Do not copy private native test fixtures or change product helpers to extend coverage.

Capture the ready List, Detail and meaningful Save/Reminder Form at desktop and narrow widths in light and dark themes, using eight to twelve images in total. Review hierarchy, spacing, alignment, legibility, actions and room for release content. Exercise palette, peek, dock and full-page controls in the same bounded journey; they do not need a separate image matrix. Keep loading/error checks separate from ready-state review.

Batch packaging, exact-package/runtime assertions and the browser journey in that dependency order after implementation is complete. Pass the first check's retained asset/report paths to the dependent drivers. A second named Groundwork invocation would include required `release-assets` again; use the coordinated batch or run the recorded dependent driver directly to avoid rebuilding its inputs. Reuse the same bytes and rerun only affected checks after a correction. Unchanged Anana source does not require its typecheck, build or broad backend suites. Retain the live GitHub response observation separately from controlled replies, and confirm the public catalogue and pinned package digests after publication.
