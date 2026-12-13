# Contributing

Keep extensions small, useful, and consistent with Anana's Scene catalogue.

## Author an extension

1. Read the [AnanaScript engine documentation](https://github.com/knosh-app/anana/blob/main/src/shared/ananascript/README.md) and the [Scenes RFC](https://github.com/knosh-app/anana/issues/38). Check the supported language and catalogue versions in the current Anana implementation.
2. Put each extension in `extensions/<name>/`. Keep its manifest, single-file `.ana` source, and user documentation together.
3. Use AnanaScript and catalogue components. Use typed bindings for input fields. Keep state in the scene and pass bindings into reusable composites.
4. Declare only the capabilities the extension uses. Do not include credentials in source, manifests, or release assets.
5. Describe the extension's inputs, saved values, commands, and reset behavior in its README.

The manifest and catalogue contract must match the installer in Anana. Coordinate changes to that contract before creating a package that needs new fields or capabilities.

## Review changes

Use Bun for the release tooling. Do not add dependencies when Bun or its built-in Node.js modules can do the work.

Complete the implementation before running the selected verification batch. Use the project guidance in [.groundwork/VERIFY.md](.groundwork/VERIFY.md). Exercise the packaged source through Anana's analyzer and Scene runtime. For UI changes, inspect the rendered extension in Anana, including narrow layouts, light and dark themes, bindings, persistence, and actions.

Keep a user's existing app instance, server, backend, login, and local data. A verification task does not authorize replacing them.

## Release changes

Read [Release distribution](docs/releases.md). A maintainer publishes a release only after the complete implementation and its selected validation batch pass.

Use a new version for changed extension packages. Keep version-pinned URLs in the catalogue. Carry forward unchanged extension entries when publishing a later catalogue.

Contributions are licensed under this repository's [MIT license](LICENSE).
