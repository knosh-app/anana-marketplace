# Release Radar: one public repository, native saved pages

- **Status:** accepted, 2026-12-14. This records the agreed design, not an executed verification result.
- **Successor:** [AnanaScript 2 module packages](module-packages.md) supersedes the manual grant model and release versions below. The one-repository workflow and four Scene identities still apply.
- **Related:** [release distribution](release-distribution.md).
- **Contract sources:** Anana `src/server/extensions/{catalog,installations,sessions}.ts`, `src/server/script-host/{documents,coordination,access}.ts`, and the [GitHub list-releases API](https://docs.github.com/en/rest/releases/releases#list-releases).

## Decision

Release Radar follows one public GitHub repository. Its `repository` preference defaults to `oven-sh/bun`. The source uses the same normal fallback when a personal Scripts session has no manifest preferences. Fetch releases through a plain public URL with `fetch_records`; no GitHub account, token or named connection is required.

Use one `ReleaseRadar` command with placements `["peek", "panel", "palette"]`. The workflow has at most four Scenes: List, Detail, Save Form and Reminder Form. Use the existing host controls for palette, peek, dock and full-page expansion. Do not add a placement-specific command or a new window API.

Save creates a native child page under an explicitly chosen, approved parent. Authorized launch context may supply the initial parent. The optional personal note starts empty. A picker remains available when full-page launch has no captured context. The optional personal reminder targets the saved page, uses a selected date at 09:00 and accepts a short note.

The parent grant must include the needed document actions and Include subpages. Workspace permission to create a page does not grant reminder access to a new root page. A failed reminder must not hide a successful save or cause a second page to be created when only the reminder is retried.

## Reason and consequences

One repository and one save/reminder flow show live data, typed Scenes, native workspace effects and the existing host surfaces without an aggregator or a feature catalogue. Nullable GitHub release fields require normal fallback handling. Bound release notes to 20,000 characters when mapping the response, before those values become Scene parameters. Keep title and subtitle labels within 240 characters. The saved tracking page contains release metadata, the source link and the person's note, not a copy of the full release body. The package requests only the host and UI actions its source uses.

Manifest defaults are supplied by real installation. Personal library sessions receive empty preferences, so the matching source fallback permits the exact packaged source to run through the existing library APIs before publication. This proves library-source execution only. The public marketplace install must still verify package identity, preference configuration and declared placements.

Marketplace work keeps Anana read-only. Reuse its actual schemas, analyzer, interpreter, existing app and exported fixtures for bounded local verification. Do not copy native test frameworks, change runtime features or add a private-checkout dependency to the public release builder. Controlled host replies remain distinct from real broker writes and fresh native reads.

Publish Release Radar `1.0.0` in catalogue `v1.1.0` after the selected validation and review pass. Carry Budget Planner `1.0.0` with identical package bytes. Push the associated marketplace changes and upload the exact validated assets. Public download checks remain separate from pre-publication package and UI checks.
