import { mkdir, readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { assertAssetSize, assertBundle, assertIndex, assertManifest, assertTag, repositoryURL, type MarketplaceEntry } from './contracts';
import { jsonBytes, sha256, writeReleaseAssets, type ReleaseAsset } from './release-assets';

export const projectRoot = resolve(import.meta.dir, '..');

export async function buildRelease(tag: string, outputDirectory: string) {
  assertTag(tag);
  const extensionsDirectory = join(projectRoot, 'extensions');
  const directories = (await readdir(extensionsDirectory, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  if (directories.length === 0) throw new Error('There are no extensions to package.');

  const assets: ReleaseAsset[] = [];
  const extensions: MarketplaceEntry[] = [];
  for (const directory of directories) {
    const folder = join(extensionsDirectory, directory);
    const manifest: unknown = await Bun.file(join(folder, 'manifest.json')).json();
    assertManifest(manifest);
    if (manifest.name !== directory) throw new Error(`Manifest name must match its directory: ${directory}`);
    const source = await Bun.file(join(folder, 'main.ana')).text();
    const bundle = { schema_version: 1, manifest, source };
    assertBundle(bundle);
    const name = `${manifest.name}-${manifest.version}.anana-extension.json`;
    const bytes = jsonBytes(bundle);
    assertAssetSize(bytes, name);
    assets.push({ name, bytes });
    extensions.push({
      id: manifest.id,
      title: manifest.title,
      description: manifest.description,
      icon: manifest.icon,
      version: manifest.version,
      bundle_url: `${repositoryURL}/releases/download/${tag}/${name}`,
      sha256: sha256(bytes),
    });
  }

  const index = { schema_version: 1, extensions };
  assertIndex(index);
  const bytes = jsonBytes(index);
  assertAssetSize(bytes, 'marketplace.json');
  assets.push({ name: 'marketplace.json', bytes });
  await mkdir(resolve(outputDirectory, '..'), { recursive: true });
  await writeReleaseAssets(outputDirectory, assets);
  return { tag, outputDirectory, assets: [...assets.map((asset) => asset.name), 'SHA256SUMS'] };
}

if (import.meta.main) {
  try {
    const [tag, destination, ...extra] = Bun.argv.slice(2);
    if (!tag || extra.length) throw new Error('Usage: bun run build <v1.0.0> [output-directory]');
    const output = resolve(projectRoot, destination ?? `dist/${tag}`);
    const result = await buildRelease(tag, output);
    console.log(`Built ${result.assets.length} release assets in ${result.outputDirectory}`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
