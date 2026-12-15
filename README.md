# Anana Marketplace

First-party [Anana](https://github.com/knosh-app/anana) extensions written in AnanaScript.

Anana downloads extension packages from this repository's public GitHub Releases over HTTPS. Installing an extension does not require Git, the GitHub CLI, or a GitHub account.

Catalogue `v2.0.0` contains Budget Planner `2.0.0` and Release Radar `2.0.0`. Both use AnanaScript 2's explicit module imports and require Scene catalogue `^2.0.0` with protocol `1`.

## Budget Planner

The first extension is **[Budget Planner](extensions/budget-planner/README.md)**. It uses typed Money values, reusable `BudgetFields`, and Anana's native Scene components to track a budget and spending. Values marked `with persist` are saved by Anana. The extension needs no external account or credentials.

Budget Planner was first published in [v1.0.0](https://github.com/knosh-app/anana-marketplace/releases/tag/v1.0.0). It is based on the [Budget example in the Scenes RFC](https://github.com/knosh-app/anana/issues/38).

## Release Radar

**[Release Radar](extensions/release-radar/README.md)** shows the latest releases of a public GitHub repository. You can save a release as an Anana page and set a reminder on it. It uses Anana's native workspace APIs and needs no GitHub account.

Installation does not ask you to select document or teamspace scopes. Open a document before launching Release Radar to use that page and its subpages, subject to your current access. You can also launch it without an open page and choose **Save under** when saving. That choice authorizes the selected page and its subpages for the extension's declared actions.

## Distribution

Each release includes a complete catalogue, versioned extension packages and checksums. The `v2.0.0` asset set includes:

- `marketplace.json`: the extension catalogue. Each entry points to a versioned package and includes its SHA-256 digest.
- `budget-planner-2.0.0.anana-extension.json`: Budget Planner's manifest and source set.
- `release-radar-2.0.0.anana-extension.json`: Release Radar's manifest, entry source and relative helper module.
- `SHA256SUMS`: checksums of the release's JSON assets.

The catalogue address is:

```text
https://github.com/knosh-app/anana-marketplace/releases/latest/download/marketplace.json
```

Anana's server retrieves the catalogue and packages over HTTPS. The web app and desktop app use Anana's API. This avoids depending on browser CORS support for GitHub release downloads. Anana checks the selected package's digest and manifest before installation.

Packages use `schema_version: 2` with a `source` object containing `entry` and `files`. The catalogue stays at `schema_version: 1`. Anana parses the source into inert syntax data and runs it in its interpreter. Scripts explicitly import standard functions from `std` and host APIs and UI components from `core`. The builder includes the original `.ana` files without compilation, rewriting or evaluation.

This is a breaking language and package change. Published v1 releases stay available with their original bytes.

## Repository layout

```text
extensions/                 Extension manifests and AnanaScript source
scripts/                    Dependency-free Bun release builder
docs/                       Package and release documentation
.groundwork/                Project decisions and verification guidance
```

The package contract matches [Anana's shared extension schemas](https://github.com/knosh-app/anana/blob/main/src/shared/extensions.ts). The standalone builder checks the contract's shape, canonical package-relative paths, and source limits: 64 files, 100,000 characters per file, and 1 MiB of UTF-8 source in total. See [Release distribution](docs/releases.md) for the full contract.

## Build release assets

Use Bun 1.3 or later. No dependency installation or Anana checkout is needed.

```sh
bun run build v2.0.0
bun run verify:release v2.0.0
```

Use the new release tag for later releases. The builder writes `dist/<tag>/`. It refuses an existing output directory. To repeat a build, pass a new output path as the second argument to both commands.

The manual **Build release assets** GitHub Actions workflow runs the same commands and uploads an artifact. It does not publish a release. Product compatibility and the selected extension validation batch must pass before publication. See [Release distribution](docs/releases.md).

## Contribute

Read [CONTRIBUTING.md](CONTRIBUTING.md). Use [Bun](https://bun.com/) for release tooling. The build does not need package dependencies.

## License

[MIT](LICENSE).
