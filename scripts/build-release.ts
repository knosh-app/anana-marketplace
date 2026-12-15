import { lstat, mkdir, readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import {
  assertAssetSize,
  assertBundle,
  assertIndex,
  assertManifest,
  assertSourcePath,
  assertSourceSet,
  assertTag,
  repositoryURL,
  sourceLimits,
  type MarketplaceEntry,
  type SourceSet,
} from './contracts';
import { jsonBytes, sha256, writeReleaseAssets, type ReleaseAsset } from './release-assets';

export const projectRoot = resolve(import.meta.dir, '..');

async function sourcePaths(directory: string, prefix = ''): Promise<string[]> {
  const paths: string[] = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = `${prefix}${entry.name}`;
    if (entry.isSymbolicLink())
      throw new Error(`Extension files must not be symbolic links: ${path}`);
    if (entry.isDirectory()) {
      paths.push(...(await sourcePaths(join(directory, entry.name), `${path}/`)));
    } else if (entry.name.endsWith('.ana')) {
      assertSourcePath(path);
      if (!entry.isFile()) throw new Error(`Source must be a regular file: ${path}`);
      paths.push(path);
    }
  }
  return paths;
}

export async function readSourceSet(directory: string): Promise<SourceSet> {
  if (!(await lstat(directory)).isDirectory())
    throw new Error(`Extension root must be a directory: ${directory}`);
  const paths = (await sourcePaths(directory)).sort();
  if (paths.length > sourceLimits.files)
    throw new Error(`Source must contain at most ${sourceLimits.files} files.`);
  const files: Record<string, string> = Object.create(null);
  for (const path of paths) files[path] = await Bun.file(join(directory, path)).text();
  const source = { entry: 'main.ana', files };
  assertSourceSet(source);
  return source;
}

export async function buildRelease(tag: string, outputDirectory: string) {
  assertTag(tag);
  const extensionsDirectory = join(projectRoot, 'extensions');
  const entries = await readdir(extensionsDirectory, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isSymbolicLink())
      throw new Error(`Extension roots must not be symbolic links: ${entry.name}`);
  }
  const directories = entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  if (directories.length === 0) throw new Error('There are no extensions to package.');

  const assets: ReleaseAsset[] = [];
  const extensions: MarketplaceEntry[] = [];
  for (const directory of directories) {
    const folder = join(extensionsDirectory, directory);
    const source = await readSourceSet(folder);
    const manifest: unknown = await Bun.file(join(folder, 'manifest.json')).json();
    assertManifest(manifest);
    if (manifest.name !== directory)
      throw new Error(`Manifest name must match its directory: ${directory}`);
    const bundle = { schema_version: 2, manifest, source };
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
    if (!tag || extra.length) throw new Error('Usage: bun run build <v2.0.0> [output-directory]');
    const output = resolve(projectRoot, destination ?? `dist/${tag}`);
    const result = await buildRelease(tag, output);
    console.log(`Built ${result.assets.length} release assets in ${result.outputDirectory}`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
