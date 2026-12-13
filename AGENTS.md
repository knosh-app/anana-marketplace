# Repository scope

This repository owns first-party AnanaScript extensions and their public GitHub release assets. Anana's language engine, installer, Scene host, and app UI belong in `knosh-app/anana`.

- Use the agreed Anana package and catalogue contract. Coordinate contract changes with the product repository.
- Keep release tooling dependency-free and use Bun.
- Keep Groundwork artifacts under `.groundwork/`.
- Use the `verify-work` skill and [.groundwork/VERIFY.md](.groundwork/VERIFY.md). Complete a coherent implementation batch before verification.
- Publish a release only after the full implementation and selected validation batch pass.
- Preserve existing development instances, app data, login, and user changes.

## Verification workflow

Use the `verify-work` skill for implementation tasks. Read `.groundwork/VERIFY.md` for project context and discover guides and checks with `groundwork view guide`. Checks live in `.groundwork/verify.d/`.
