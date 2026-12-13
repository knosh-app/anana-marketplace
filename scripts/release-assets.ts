import { createHash } from 'node:crypto';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

export interface ReleaseAsset {
  name: string;
  bytes: Uint8Array;
}

export function jsonBytes(value: unknown): Uint8Array {
  return new TextEncoder().encode(`${JSON.stringify(value, null, 2)}\n`);
}

export function sha256(bytes: Uint8Array): string {
  return createHash('sha256').update(bytes).digest('hex');
}

export async function writeReleaseAssets(
  outputDirectory: string,
  assets: ReleaseAsset[],
): Promise<void> {
  if (assets.length === 0) throw new Error('There are no release assets to write.');

  const names = new Set<string>();
  for (const asset of assets) {
    if (!/^[a-z0-9][a-z0-9._-]*\.json$/.test(asset.name)) {
      throw new Error(`Invalid JSON asset name: ${asset.name}`);
    }
    if (names.has(asset.name)) throw new Error(`Duplicate asset name: ${asset.name}`);
    names.add(asset.name);
  }

  // Refuse an existing output directory so a failed build cannot mix versions.
  await mkdir(outputDirectory);

  const checksums: string[] = [];
  for (const asset of assets) {
    await Bun.write(join(outputDirectory, asset.name), asset.bytes);
    checksums.push(`${sha256(asset.bytes)}  ${asset.name}`);
  }
  await Bun.write(join(outputDirectory, 'SHA256SUMS'), `${checksums.join('\n')}\n`);
}
