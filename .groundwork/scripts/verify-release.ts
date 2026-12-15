import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { readdir } from 'node:fs/promises';
import { basename, join, resolve } from 'node:path';
import { buildRelease, projectRoot, readSourceSet } from '../../scripts/build-release';
import {
  assertAssetSize,
  assertBundle,
  assertIndex,
  assertTag,
  repositoryURL,
} from '../../scripts/contracts';

async function verifyRelease(tag: string, directory: string) {
  assertTag(tag);
  const indexBytes = await Bun.file(join(directory, 'marketplace.json')).bytes();
  assertAssetSize(indexBytes, 'marketplace.json');
  const index: unknown = JSON.parse(new TextDecoder().decode(indexBytes));
  assertIndex(index);
  assert.ok(index.extensions.length > 0, 'The release must contain an extension.');

  const checksums = new Map<string, string>();
  const checksumText = await Bun.file(join(directory, 'SHA256SUMS')).text();
  for (const line of checksumText.trimEnd().split('\n')) {
    const match = /^([a-f0-9]{64})  ([a-z0-9][a-z0-9._-]*\.json)$/.exec(line);
    assert.ok(match, `Invalid checksum line: ${line}`);
    const [, digest, name] = match;
    assert.ok(!checksums.has(name!), `Duplicate checksum: ${name}`);
    checksums.set(name!, digest!);
  }

  const expectedAssets = ['marketplace.json'];
  const packages = [];
  for (const entry of index.extensions) {
    const name = basename(new URL(entry.bundle_url).pathname);
    assert.equal(entry.bundle_url, `${repositoryURL}/releases/download/${tag}/${name}`);
    const bytes = await Bun.file(join(directory, name)).bytes();
    assertAssetSize(bytes, name);
    const digest = createHash('sha256').update(bytes).digest('hex');
    assert.equal(digest, entry.sha256, `Index digest mismatch: ${name}`);
    const bundle: unknown = JSON.parse(new TextDecoder().decode(bytes));
    assertBundle(bundle);
    assert.equal(name, `${bundle.manifest.name}-${bundle.manifest.version}.anana-extension.json`);
    for (const field of ['id', 'title', 'description', 'icon', 'version'] as const) {
      assert.equal(entry[field], bundle.manifest[field], `Index metadata mismatch: ${field}`);
    }
    const sourceDirectory = join(projectRoot, 'extensions', bundle.manifest.name);
    const source = await readSourceSet(sourceDirectory);
    assert.deepEqual(
      bundle.manifest,
      await Bun.file(join(sourceDirectory, 'manifest.json')).json(),
    );
    assert.deepEqual(
      bundle.source,
      { entry: source.entry, files: { ...source.files } },
      `Source set mismatch: ${name}`,
    );
    expectedAssets.push(name);
    packages.push({
      id: entry.id,
      version: entry.version,
      name,
      sha256: digest,
      bytes: bytes.byteLength,
      entry: source.entry,
      files: Object.keys(source.files),
    });
  }

  assert.deepEqual([...checksums.keys()].sort(), [...expectedAssets].sort());
  for (const name of expectedAssets) {
    const bytes = await Bun.file(join(directory, name)).bytes();
    assert.equal(
      createHash('sha256').update(bytes).digest('hex'),
      checksums.get(name),
      `Checksum mismatch: ${name}`,
    );
  }
  assert.deepEqual((await readdir(directory)).sort(), [...expectedAssets, 'SHA256SUMS'].sort());
  return {
    tag,
    packages,
    source: 'exact checked-in manifest and complete inert AnanaScript source set',
    assets: expectedAssets,
  };
}

try {
  const args = Bun.argv.slice(2);
  const build = args.includes('--build');
  const [tag, destination, ...extra] = args.filter((argument) => argument !== '--build');
  if (!tag || extra.length)
    throw new Error('Usage: bun run verify:release <v2.0.0> [output-directory] [--build]');
  const evidence = process.env.GROUNDWORK_EVIDENCE_DIR;
  let directory = resolve(projectRoot, destination ?? `dist/${tag}`);
  if (evidence && !destination) directory = join(evidence, 'assets');
  if (build) await buildRelease(tag, directory);
  const report = await verifyRelease(tag, directory);
  if (evidence) {
    await Bun.write(join(evidence, 'package-report.json'), `${JSON.stringify(report, null, 2)}\n`);
    await Bun.write(
      join(evidence, 'result.json'),
      JSON.stringify(
        {
          observations: [
            {
              status: 'passed',
              observed: `${report.packages.length} package(s) match all source files, the standalone v2 wire contract, versioned URLs, index digests, and SHA256SUMS.`,
              evidence: ['package-report.json', 'assets/marketplace.json', 'assets/SHA256SUMS'],
            },
          ],
        },
        null,
        2,
      ),
    );
  }
  console.log(
    `Verified ${report.packages.length} package(s) and all release checksums in ${directory}`,
  );
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
