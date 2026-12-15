# Contributing

Keep extensions small, useful, and consistent with Anana's Scene catalogue.

## Author an extension

1. Read the [AnanaScript engine documentation](https://github.com/knosh-app/anana/blob/main/src/shared/ananascript/README.md) and the [Scenes RFC](https://github.com/knosh-app/anana/issues/38). Check the supported language and catalogue versions in the current Anana implementation.
2. Put each extension in `extensions/<name>/`. Keep its manifest, `main.ana`, relative `.ana` modules, and user documentation together. The builder includes every `.ana` file under this directory.
3. Use AnanaScript 2 and explicit imports from `std` and `core`. Import UI tags from `core.ui`, constructors from `std.data`, and native host types from `core.types`. Use typed bindings for input fields. Keep state in the scene and pass bindings into reusable composites.
4. Declare only the capabilities the extension uses. Do not include credentials in source, manifests, or release assets.
5. Describe the extension's inputs, saved values, commands, and reset behavior in its README.

The manifest and catalogue contract must match the installer in Anana. Coordinate changes to that contract before creating a package that needs new fields or capabilities.

Use a literal relative import such as `let helpers = @import('./lib/helpers.ana')` for a package module. That file declares exactly one `export module Name { ... }`. Its declarations are available directly on `helpers`, with no `.Name` wrapper. Top-level imports and helpers stay private. The entry file does not need an export. See Release Radar's [helper module](extensions/release-radar/lib/release-helpers.ana) for an example.

Use canonical portable package paths with forward slashes. Valid Unicode names are permitted. Preserve exact case and Unicode spelling; do not apply NFC normalization. Do not use absolute paths, backslashes, colons, control characters, empty path segments, or `.` and `..` segments in stored paths. Relative imports can use `..` only when they resolve within the package root. Source files and directories must not be symbolic links. See [source limits](docs/releases.md#source-set-contract).

Keep capability names in the manifest in their canonical host form, such as `fetch_records` and `create_document`. Import aliases do not change these names. Installation does not ask for document or teamspace scopes. Use the launch page or an explicit host document-picker choice for document access, subject to the user's current permissions.

## Review changes

Use Bun for the release tooling. Do not add dependencies when Bun or its built-in Node.js modules can do the work.

Complete the implementation before running the selected verification batch. Use the project guidance in [.groundwork/VERIFY.md](.groundwork/VERIFY.md). Exercise the packaged source through Anana's analyzer and Scene runtime. For UI changes, inspect the rendered extension in Anana, including narrow layouts, light and dark themes, bindings, persistence, and actions.

Keep a user's existing app instance, server, backend, login, and local data. A verification task does not authorize replacing them.

## Release changes

Read [Release distribution](docs/releases.md). A maintainer publishes a release only after the complete implementation and its selected validation batch pass.

Use a new version for changed extension packages. Keep version-pinned URLs in the catalogue. Carry forward unchanged extension entries when publishing a later catalogue.

Contributions are licensed under this repository's [MIT license](LICENSE).
