# Release distribution

## Assets

The first planned tag is `v1.0.0`. It contains `marketplace.json`, `budget-planner-1.0.0.anana-extension.json`, and `SHA256SUMS`.

The extension package is a JSON object with `manifest` and `source`. `source` is the original AnanaScript text. The exact manifest and catalogue fields must match Anana's installer contract.

The catalogue is a full list of available extensions. Entries point to specific release assets and include SHA-256 digests of their exact UTF-8 bytes. A later catalogue can retain entries that point to earlier releases.

## Download addresses

Discover the current catalogue through:

```text
https://github.com/knosh-app/anana-marketplace/releases/latest/download/marketplace.json
```

Download a selected package through a version-pinned address:

```text
https://github.com/knosh-app/anana-marketplace/releases/download/v1.0.0/budget-planner-1.0.0.anana-extension.json
```

The first address changes with the latest release. The second identifies one release asset. Do not replace published package bytes under an existing version. Publish a new version instead.

These are uploaded release assets, not GitHub's automatic source-code archives. GitHub documents the `releases/latest/download/<asset>` form in [Linking to releases](https://docs.github.com/en/repositories/releasing-projects-on-github/linking-to-releases).

## Web and desktop

Anana's server downloads the public assets over HTTPS and exposes them through its authenticated API. Both web and desktop use that API. Installation requires no GitHub token, Git installation, or GitHub CLI on a user's device.

GitHub documents [CORS support for its REST API](https://docs.github.com/en/rest/using-the-rest-api/using-cors-and-jsonp-to-make-cross-origin-requests). That guarantee does not establish CORS support for every release-download redirect. The [release asset API](https://docs.github.com/en/rest/releases/assets#get-a-release-asset) can return either a streamed `200` response or a `302` redirect when requesting `application/octet-stream`. The downloader must handle redirects.

Using the REST API for every catalogue download would also use its [unauthenticated quota of 60 requests per originating IP per hour](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api#primary-rate-limit-for-unauthenticated-users). The product uses the static release addresses instead. This does not imply that GitHub downloads have no service limits.

## Build and publish

The Bun builder stages release assets under `dist/<tag>/` and writes SHA-256 checksums. It never publishes to GitHub. Its package assembly is finalized with the Anana installer contract.

Before publication, validate the generated catalogue and packages with Anana's actual schemas and analyzer. Exercise Budget Planner's typed bindings, derived totals, reset action, and persisted state through the Scene host. Inspect the ready-state UI in the supported layouts and themes.

After the complete validation batch passes, a maintainer can upload all assets to one draft release and publish that release after the upload completes. Commit and push the associated source changes. Keep older assets available for installed and pinned versions.
