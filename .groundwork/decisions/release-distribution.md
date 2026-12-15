# Public release assets for extension distribution

- **Status:** accepted, 2026-12-13. Wire format coordinated with Anana's `src/shared/extensions.ts`.
- **Successor:** [AnanaScript 2 module packages](module-packages.md) supersedes the package shape and compatibility version below. The HTTPS distribution and immutable-byte decisions still apply.
- **Sources:** user task; main-session contract update; [GitHub release links](https://docs.github.com/en/repositories/releasing-projects-on-github/linking-to-releases), [release asset responses](https://docs.github.com/en/rest/releases/assets#get-a-release-asset), [REST CORS](https://docs.github.com/en/rest/using-the-rest-api/using-cors-and-jsonp-to-make-cross-origin-requests), and [REST quotas](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api).

## Decision

Publish a complete `marketplace.json` catalogue and versioned JSON extension packages as GitHub release assets in `knosh-app/anana-marketplace`. Each package contains `schema_version: 1`, a manifest, and original AnanaScript source. The catalogue contains `schema_version: 1` and `extensions`. Entries carry version-pinned HTTPS asset URLs and SHA-256 digests of the exact package bytes.

Anana's server retrieves the catalogue through `/releases/latest/download/marketplace.json` and follows each selected version-pinned URL. Both browser and desktop clients use Anana's authenticated API. Runtime installation requires no Git, `gh`, GitHub token, or GitHub account.

## Reason and consequences

GitHub explicitly documents stable latest-release download links. Its REST API has browser CORS support, but that guarantee does not cover every release URL or redirected asset origin. Fetching release assets on the server gives web and desktop the same behavior without relying on release-asset CORS.

The unauthenticated REST quota is 60 requests per originating IP per hour. Static release addresses avoid making catalogue discovery depend on that API quota. They do not remove GitHub's general service limits.

The first release is planned as `v1.0.0`, with `budget-planner-1.0.0.anana-extension.json`. New catalogues can retain entries pointing to older releases. Publish changed package bytes under a new version; do not replace an existing version's bytes.

The public builder and workflow must work without a private Anana checkout, credentials, or package dependencies. The standalone validator checks the wire format and byte integrity; source stays inert. Release verification additionally uses the actual Anana schemas, analyzer, and runtime in the product checkout. This boundary avoids copying the language runtime into the public marketplace.

Publication waits for the complete product implementation and selected validation batch. Documentation research is not evidence that the product installer or a release asset has been exercised.
