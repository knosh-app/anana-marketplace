# Anana Marketplace

First-party [Anana](https://github.com/knosh-app/anana) extensions written in AnanaScript.

Anana downloads extension packages from this repository's public GitHub Releases over HTTPS. Installing an extension does not require Git, the GitHub CLI, or a GitHub account.

## Budget Planner

The first extension is **Budget Planner**. It uses typed Money values, reusable `BudgetFields`, and Anana's native Scene components to track a budget and spending. Values marked `with persist` are saved by Anana. The extension needs no external account or credentials.

Budget Planner is being prepared for the first release. It is based on the [Budget example in the Scenes RFC](https://github.com/knosh-app/anana/issues/38).

## Distribution

Each release includes:

- `marketplace.json`: the extension catalogue. Each entry points to a versioned package and includes its SHA-256 digest.
- `budget-planner-1.0.0.anana-extension.json`: the first extension package, containing its manifest and AnanaScript source.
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

The package contract is being coordinated with Anana's Scene host before the first release.

## Contribute

Read [CONTRIBUTING.md](CONTRIBUTING.md). Use [Bun](https://bun.com/) for release tooling. The build does not need package dependencies.

## License

[MIT](LICENSE).
