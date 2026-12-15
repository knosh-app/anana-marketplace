# Release distribution

## Assets

Each release contains `marketplace.json`, one package per extension version, and `SHA256SUMS`. Catalogue `v2.0.0` contains Budget Planner `2.0.0` and Release Radar `2.0.0`.

The extension package is a strict JSON object with `schema_version: 2`, `manifest`, and `source`. The manifest requires language `ananascript-2`, catalogue `^2.0.0`, and protocol `1`. The `source` object holds the original AnanaScript entry and module files, with no compilation or rewriting.

The catalogue is a strict JSON object with `schema_version: 1` and `extensions`. Each entry contains `id`, `title`, `description`, `icon`, `version`, `bundle_url`, and `sha256`. The first extension ID is `knosh-app/budget-planner`.

The authoritative contract is [Anana's shared extension schemas](https://github.com/knosh-app/anana/blob/main/src/shared/extensions.ts) and its source-set schema. The standalone shape checks in `scripts/contracts.ts` mirror this wire format. They also enforce the installer's 8 MiB JSON asset limit and official release URL policy.

The catalogue is a full list of available extensions. Entries point to specific release assets and include SHA-256 digests of their exact UTF-8 bytes. A later catalogue can retain entries that point to earlier releases.

### Source-set contract

The `source` field has this shape:

```json
{
  "entry": "main.ana",
  "files": {
    "main.ana": "let helpers = @import('./lib/helpers.ana')\nlet title = helpers.label()\n",
    "lib/helpers.ana": "export module Helpers {\n  action label(): Text { \"Example\" }\n}\n"
  }
}
```

- `entry` names an existing file in `files`. This repository uses `main.ana`.
- Keys are canonical portable, package-relative paths of at most 1,024 characters. Valid Unicode names are permitted; malformed Unicode is rejected. Preserve exact case and Unicode spelling without NFC normalization. Use forward slashes. Absolute paths, backslashes, colons, control characters (`U+0000–U+001F` and `U+007F–U+009F`), empty path segments, and `.` or `..` segments are invalid in stored paths. Relative imports can use `..` only when they resolve within the package root.
- A source set contains 1–64 files. Each file has at most 100,000 characters. All file contents together have at most 1 MiB of UTF-8 text.
- The builder includes every regular `.ana` file under the extension root, including files that are not imported. It rejects symbolic links and sorts file paths before serialization.
- A relative import uses a literal path such as `@import('./lib/helpers.ana')`. Module files declare exactly one `export module Name { ... }`. Imported members are available directly on the module value. Top-level imports and helpers stay private. The entry file does not need an export.
- Standard functions and constructors come from explicit `std` imports. Host functions, native types, context and UI tags come from explicit `core` imports. Primitive type annotations and receiver methods remain intrinsic. There are no ambient host functions, constructors, UI tags or context values.

The package SHA-256 covers all actual JSON asset bytes, including the manifest and every source file. Anana also computes a separate SHA-256 identity over the normalized source graph for product source validation. That graph identity does not replace the asset digest.

### v2.0.0 asset set

Catalogue `v2.0.0` contains:

- `marketplace.json`
- `budget-planner-2.0.0.anana-extension.json`
- `release-radar-2.0.0.anana-extension.json`
- `SHA256SUMS`

Both extension packages change for the module API. The builder pins their URLs to `v2.0.0`. Publish this complete asset set after the full implementation and selected validation batch pass. Keep the published `v1.0.0` and `v1.1.0` releases and assets unchanged. Bundle v1 and its ambient API are not accepted as v2 packages.

## Download addresses

Discover the current catalogue through:

```text
https://github.com/knosh-app/anana-marketplace/releases/latest/download/marketplace.json
```

Download a selected package through a version-pinned address:

```text
https://github.com/knosh-app/anana-marketplace/releases/download/v2.0.0/budget-planner-2.0.0.anana-extension.json
```

The first address changes with the latest release. The second identifies one release asset. Do not replace published package bytes under an existing version. Publish a new version instead.

These are uploaded release assets, not GitHub's automatic source-code archives. GitHub documents the `releases/latest/download/<asset>` form in [Linking to releases](https://docs.github.com/en/repositories/releasing-projects-on-github/linking-to-releases).

## Web and desktop

Anana's server downloads the public assets over HTTPS and exposes them through its authenticated API. Both web and desktop use that API. Installation requires no GitHub token, Git installation, or GitHub CLI on a user's device.

GitHub documents [CORS support for its REST API](https://docs.github.com/en/rest/using-the-rest-api/using-cors-and-jsonp-to-make-cross-origin-requests). That guarantee does not establish CORS support for every release-download redirect. The [release asset API](https://docs.github.com/en/rest/releases/assets#get-a-release-asset) can return either a streamed `200` response or a `302` redirect when requesting `application/octet-stream`. The downloader must handle redirects.

Using the REST API for every catalogue download would also use its [unauthenticated quota of 60 requests per originating IP per hour](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api#primary-rate-limit-for-unauthenticated-users). The product uses the static release addresses instead. This does not imply that GitHub downloads have no service limits.

## Build and publish

The Bun builder reads all directories under `extensions/`, stages release assets under `dist/<tag>/`, and writes SHA-256 checksums. It validates the JSON shape and size limits before writing. It never evaluates source or publishes to GitHub.

No installed dependencies, private checkout, or credentials are needed to build and verify the assets:

```sh
bun run build v2.0.0
bun run verify:release v2.0.0
```

The second command checks the written files. It checks the index metadata, version-pinned URLs, package digests, and `SHA256SUMS`. It also compares the packaged manifest, entry and complete source-file map with the repository files. Both commands accept an optional output directory as the second argument. The builder requires a new output directory to keep stale files out of a release. Use the new release tag for later releases.

For a recorded standalone verification run, use:

```sh
groundwork verify release-assets
```

That check targets `v2.0.0` and builds into its external evidence directory. It does not use or overwrite `dist/<tag>/`. Pass its exact packages, index and packaging report to dependent product checks and upload those same asset files. Run packaging only after the coordinated product and marketplace implementation batch is complete.

The manual **Build release assets** GitHub Actions workflow builds and verifies the same files on a public runner, then uploads them as an artifact. It needs only this public repository and Bun. It has no automatic push trigger and does not publish releases.

Before publication, validate the generated catalogue and packages with Anana's actual schemas and analyzer. Pass each complete source set to the engine so relative imports use the packaged files. Exercise each changed extension's bindings, actions, and persisted state through the Scene host. Inspect the ready-state UI in the supported layouts and themes.

Installation does not ask users to select document or teamspace scopes. Product validation must cover a launch from an open document and a launch without one. The launch page and its subpages are authorized subject to current access. An explicit **Save under** document-picker choice authorizes the selected page and its subpages. Confirm that saving and setting a reminder work under those scopes.

This standalone check does not validate AnanaScript semantics or exercise the product. Before publication, the product validation batch must parse these exact generated files with Anana's authoritative schemas and analyze the packaged source. Product runtime and visual checks are separate from this repository's build.

After the complete validation batch passes:

1. Commit and push all associated marketplace source, including every `.ana` file, the manifests, and release tooling.
2. Create and push the release tag at that commit.

   ```sh
   git tag vX.Y.Z
   git push origin vX.Y.Z
   ```

3. Upload the exact validated bytes to a draft release.

   ```sh
   gh release create vX.Y.Z \
     dist/vX.Y.Z/marketplace.json \
     dist/vX.Y.Z/*.anana-extension.json \
     dist/vX.Y.Z/SHA256SUMS \
     --repo knosh-app/anana-marketplace \
     --verify-tag --draft --title "Anana Marketplace vX.Y.Z" \
     --notes "<What changed in this release>"
   ```

4. Publish the complete draft.

   ```sh
   gh release edit vX.Y.Z --repo knosh-app/anana-marketplace --draft=false --latest
   ```

The GitHub CLI is a maintainer publishing tool only. Anana does not use it for installation. Do not rebuild or edit the assets between validation and upload. Keep older assets available for installed and pinned versions.
