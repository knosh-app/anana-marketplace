# Anana Marketplace

First-party [Anana](https://github.com/knosh-app/anana) extensions written in AnanaScript.

Anana downloads extension packages from this repository's public GitHub Releases over HTTPS. Installing an extension does not require Git, the GitHub CLI, or a GitHub account.

## Budget Planner

The first extension is **[Budget Planner](extensions/budget-planner/README.md)**. It uses typed Money values, reusable `BudgetFields`, and Anana's native Scene components to track a budget and spending. Values marked `with persist` are saved by Anana. The extension needs no external account or credentials.

Budget Planner was first published in [v1.0.0](https://github.com/knosh-app/anana-marketplace/releases/tag/v1.0.0). It is based on the [Budget example in the Scenes RFC](https://github.com/knosh-app/anana/issues/38).

## Release Radar

**[Release Radar](extensions/release-radar/README.md)** shows the latest releases of a public GitHub repository. You can save a release as an Anana page and set a reminder on it. It uses Anana's native workspace APIs and needs no GitHub account.

## Distribution

Each release includes a complete catalogue, versioned extension packages and checksums. The `v1.1.0` asset set includes:

- `marketplace.json`: the extension catalogue. Each entry points to a versioned package and includes its SHA-256 digest.
- `budget-planner-1.0.0.anana-extension.json`: Budget Planner, with the same package bytes as `v1.0.0`.
- `release-radar-1.0.0.anana-extension.json`: Release Radar, containing its manifest and original AnanaScript source.
- `SHA256SUMS`: checksums of the release's JSON assets.

The catalogue address is:

```text
https://github.com/knosh-app/anana-marketplace/releases/latest/download/marketplace.json
```

Anana's server retrieves the catalogue and packages over HTTPS. The web app and desktop app use Anana's API. This avoids depending on browser CORS support for GitHub release downloads. Anana checks the selected package's digest and manifest before installation.

Extensions contain AnanaScript source. Anana parses that source into inert syntax data and runs it in its interpreter. Scenes use the closed Anana component catalogue.

## Repository layout

```text
extensions/                 Extension manifests and AnanaScript source
scripts/                    Dependency-free Bun release builder
docs/                       Package and release documentation
.groundwork/                Project decisions and verification guidance
```

The package contract matches [Anana's shared extension schemas](https://github.com/knosh-app/anana/blob/main/src/shared/extensions.ts). The standalone builder checks that contract's shape and size limits. It treats AnanaScript as text.

## Build release assets

Use Bun 1.3 or later. No dependency installation or Anana checkout is needed.

```sh
bun run build vX.Y.Z
bun run verify:release vX.Y.Z
```

Replace `vX.Y.Z` with the new release tag. The builder writes `dist/vX.Y.Z/`. It refuses an existing output directory. To repeat a build, pass a new output path as the second argument to both commands.

The manual **Build release assets** GitHub Actions workflow runs the same commands and uploads an artifact. It does not publish a release. Product compatibility and the selected extension validation batch must pass before publication. See [Release distribution](docs/releases.md).

## Contribute

Read [CONTRIBUTING.md](CONTRIBUTING.md). Use [Bun](https://bun.com/) for release tooling. The build does not need package dependencies.

## License

[MIT](LICENSE).
