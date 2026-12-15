# AnanaScript 2 module packages

- **Status:** accepted, 2026-12-15. This records the coordinated contract, not an executed verification result.
- **Sources:** product `src/shared/extensions.ts`, `src/shared/script-source.ts`, `src/shared/ananascript/{modules,source-set}.ts`; the coordinated module API and install policy.
- **Supersedes:** the v1 package shape in [release distribution](release-distribution.md) and the manual scope model in [Release Radar](release-radar.md).

## Decision

Publish catalogue `v2.0.0` with Budget Planner `2.0.0` and Release Radar `2.0.0`. Keep published v1 assets unchanged. Bundles use `schema_version: 2`, `manifest`, and `source: { entry, files }`. Manifests require `ananascript-2`, catalogue `^2.0.0`, and protocol `1`. The marketplace index remains schema `1`.

The public builder includes every regular `.ana` file under each extension root as inert original text. It rejects symbolic links and invalid package paths, sorts paths, and enforces 64 files, 100,000 characters per file, 1 MiB aggregate UTF-8 source, and 8 MiB JSON assets. Paths are canonical portable package-relative names of at most 1,024 characters. Valid Unicode names retain exact case and spelling without NFC normalization. Stored paths reject malformed Unicode, absolute paths, backslashes, colons, controls U+0000–U+001F and U+007F–U+009F, and empty, dot or dot-dot segments. Relative import dot-dot segments must resolve within the package root. The entry must exist. Asset digests continue to cover the exact JSON bytes; the product separately owns normalized source-graph identity, analysis, caching, and cycle handling.

Scripts explicitly import constructors and standard functions from `std`, and host APIs, context, native types and UI tags from `core`. Primitive type annotations and receiver methods remain intrinsic. No globals are injected during build or execution. Canonical host capability names stay unchanged in manifests.

Release Radar imports one real relative module, `./lib/release-helpers.ana`, which exports the existing repository validator and text helpers directly. Its regex import stays private. All four Scenes stay in the entry, and persisted Scene/state identities stay unchanged in both extensions.

Installation has no manual document or teamspace scope selection. Opening a document before launch authorizes that page and its subpages for declared actions under the user's current ACL. Launch without a document remains available. An explicit host document-picker choice authorizes the selected page and its subpages for saving and reminders. Private filesystem storage has a separate user approval model and is not used by these extensions.

## Reason and consequences

The breaking module API makes dependencies and the package source graph explicit. A multi-file Release Radar package demonstrates real module loading without changing its workflow. Keeping the standalone builder dependency-free and source-inert preserves public build reproducibility without copying the private engine.

Finish the coordinated product and marketplace implementation before packaging. Validate those exact assets with the product schemas, module analyzer, Scene runtime, and selected UI/native journeys. Publish after the complete selected batch passes. Upload the same bytes and retain earlier release assets.
