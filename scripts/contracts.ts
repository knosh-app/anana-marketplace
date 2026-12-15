// Wire format from Anana's src/shared/extensions.ts. Keep source text inert here.
export const repositoryURL = 'https://github.com/knosh-app/anana-marketplace';
export const assetByteLimit = 8 * 1024 * 1024;
export const sourceLimits = { files: 64, fileChars: 100_000, bytes: 1024 * 1024 } as const;
const identifier = /^[A-Za-z_][A-Za-z0-9_]*$/;
const extensionId = /^[a-z0-9][a-z0-9-]*\/[a-z0-9][a-z0-9-]*$/;
const name = /^[a-z0-9][a-z0-9-]*$/;
const version = /^\d+\.\d+\.\d+$/;
const icon = /^[a-z][a-z0-9-]*$/;
const placements = ['palette', 'modal', 'panel', 'peek', 'block'];
const uiActions = [
  'toast',
  'open',
  'copy',
  'focus',
  'close',
  'push',
  'pop',
  'replace',
  'pop_to_root',
];

export interface Manifest {
  id: string;
  name: string;
  title: string;
  description: string;
  version: string;
  icon: string;
  requires: { language: 'ananascript-2'; catalogue: string; protocol: 1 };
  scenes: string[];
  commands: { name: string; scene: string; placement: string[] }[];
  capabilities: { actions: string[]; ui: string[]; connections: Record<string, unknown>[] };
  preferences: Record<string, unknown>[];
}

export interface MarketplaceEntry {
  id: string;
  title: string;
  description: string;
  icon: string;
  version: string;
  bundle_url: string;
  sha256: string;
}

export interface MarketplaceIndex {
  schema_version: 1;
  extensions: MarketplaceEntry[];
}

export interface SourceSet {
  entry: string;
  files: Record<string, string>;
}

export interface ExtensionBundle {
  schema_version: 2;
  manifest: Manifest;
  source: SourceSet;
}

function requireValue(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function object(
  value: unknown,
  required: string[],
  optional: string[] = [],
): Record<string, unknown> {
  requireValue(
    value !== null && typeof value === 'object' && !Array.isArray(value),
    'Expected a JSON object.',
  );
  const record = value as Record<string, unknown>;
  for (const key of required) requireValue(Object.hasOwn(record, key), `Missing field: ${key}`);
  for (const key of Object.keys(record)) {
    requireValue(required.includes(key) || optional.includes(key), `Unknown field: ${key}`);
  }
  return record;
}

function text(
  value: unknown,
  field: string,
  max: number,
  pattern?: RegExp,
  nonempty = false,
): asserts value is string {
  requireValue(
    typeof value === 'string' && value.length <= max,
    `${field} must be text of at most ${max} characters.`,
  );
  if (nonempty) requireValue(value.trim().length > 0, `${field} must not be empty.`);
  if (pattern) requireValue(pattern.test(value), `Invalid ${field}: ${value}`);
}

function list(value: unknown, field: string, max: number, min = 0): unknown[] {
  requireValue(
    Array.isArray(value) && value.length >= min && value.length <= max,
    `${field} must contain ${min}–${max} items.`,
  );
  return value;
}

function choice(value: unknown, values: readonly unknown[], field: string) {
  requireValue(values.includes(value), `Invalid ${field}: ${String(value)}`);
}

function url(value: unknown, field: string) {
  text(value, field, 2048);
  try {
    new URL(value);
  } catch {
    throw new Error(`Invalid ${field}: ${value}`);
  }
}

function jsonValue(value: unknown): void {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return;
  if (typeof value === 'number') {
    requireValue(Number.isFinite(value), 'JSON numbers must be finite.');
    return;
  }
  requireValue(typeof value === 'object', 'Expected a JSON value.');
  for (const child of Object.values(value)) jsonValue(child);
}

function metadata(record: Record<string, unknown>) {
  text(record.id, 'id', 120, extensionId);
  text(record.title, 'title', 100, undefined, true);
  text(record.description, 'description', 1000);
  text(record.version, 'version', 40, version);
  text(record.icon, 'icon', 80, icon);
}

function connection(value: unknown) {
  const record = object(value, ['name', 'origin', 'path_prefix', 'methods', 'auth_type', 'owner']);
  text(record.name, 'connection name', 80, identifier);
  url(record.origin, 'connection origin');
  text(record.path_prefix, 'connection path_prefix', 2048, /^\//);
  for (const method of list(record.methods, 'methods', 7, 1)) {
    choice(method, ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'], 'method');
  }
  choice(record.auth_type, ['none', 'bearer', 'header'], 'auth_type');
  choice(record.owner, ['user', 'workspace'], 'connection owner');
}

function preference(value: unknown) {
  const record = object(value, ['name', 'title', 'type'], ['description', 'required', 'default']);
  text(record.name, 'preference name', 80, identifier);
  text(record.title, 'preference title', 100, undefined, true);
  choice(
    record.type,
    [
      'Text',
      'Number',
      'Money',
      'Percent',
      'Boolean',
      'Date',
      'Time',
      'DateTime',
      'Duration',
      'URL',
      'Email',
      'DocumentRef',
    ],
    'preference type',
  );
  if (Object.hasOwn(record, 'description')) text(record.description, 'preference description', 500);
  if (Object.hasOwn(record, 'required'))
    requireValue(typeof record.required === 'boolean', 'preference required must be Boolean.');
  if (Object.hasOwn(record, 'default')) jsonValue(record.default);
}

export function assertManifest(value: unknown): asserts value is Manifest {
  const record = object(value, [
    'id',
    'name',
    'title',
    'description',
    'version',
    'icon',
    'requires',
    'scenes',
    'commands',
    'capabilities',
    'preferences',
  ]);
  metadata(record);
  text(record.name, 'name', 80, name);
  const requires = object(record.requires, ['language', 'catalogue', 'protocol']);
  choice(requires.language, ['ananascript-2'], 'language');
  text(requires.catalogue, 'catalogue', 80, undefined, true);
  choice(requires.protocol, [1], 'protocol');
  for (const scene of list(record.scenes, 'scenes', 50, 1)) text(scene, 'scene', 80, identifier);
  for (const value of list(record.commands, 'commands', 50, 1)) {
    const command = object(value, ['name', 'scene', 'placement']);
    text(command.name, 'command name', 100, undefined, true);
    text(command.scene, 'command scene', 80, identifier);
    requireValue(
      (record.scenes as string[]).includes(command.scene),
      `Command references an undeclared scene: ${command.scene}`,
    );
    for (const placement of list(command.placement, 'placement', 5, 1))
      choice(placement, placements, 'placement');
  }
  const capabilities = object(record.capabilities, ['actions', 'ui', 'connections']);
  for (const action of list(capabilities.actions, 'actions', 100))
    text(action, 'action', 80, identifier);
  for (const action of list(capabilities.ui, 'ui', 10)) choice(action, uiActions, 'UI action');
  for (const value of list(capabilities.connections, 'connections', 30)) connection(value);
  for (const value of list(record.preferences, 'preferences', 50)) preference(value);
}

export function assertSourcePath(value: unknown): asserts value is string {
  text(value, 'source path', 1024);
  requireValue(
    value.isWellFormed() &&
      !value.startsWith('/') &&
      !/[\\:\u0000-\u001f\u007f-\u009f]/.test(value),
    `Invalid package source path: ${value}`,
  );
  requireValue(
    value.split('/').every((part) => part !== '' && part !== '.' && part !== '..'),
    `Source path must be canonical and package-relative: ${value}`,
  );
}

export function assertSourceSet(value: unknown): asserts value is SourceSet {
  const record = object(value, ['entry', 'files']);
  assertSourcePath(record.entry);
  requireValue(
    record.files !== null && typeof record.files === 'object' && !Array.isArray(record.files),
    'Source files must be a JSON object.',
  );
  const files = record.files as Record<string, unknown>;
  const paths = Object.keys(files);
  requireValue(
    paths.length > 0 && paths.length <= sourceLimits.files,
    `Source must contain 1–${sourceLimits.files} files.`,
  );
  let bytes = 0;
  const encoder = new TextEncoder();
  for (const path of paths) {
    assertSourcePath(path);
    const source = files[path];
    text(source, `source ${path}`, sourceLimits.fileChars);
    bytes += encoder.encode(source).byteLength;
  }
  requireValue(bytes <= sourceLimits.bytes, 'Source exceeds 1 MiB of UTF-8 text.');
  requireValue(Object.hasOwn(files, record.entry), `Entry source is missing: ${record.entry}`);
}

export function assertBundle(value: unknown): asserts value is ExtensionBundle {
  const record = object(value, ['schema_version', 'manifest', 'source']);
  choice(record.schema_version, [2], 'bundle schema_version');
  assertManifest(record.manifest);
  assertSourceSet(record.source);
}

export function assertIndex(value: unknown): asserts value is MarketplaceIndex {
  const record = object(value, ['schema_version', 'extensions']);
  choice(record.schema_version, [1], 'index schema_version');
  const ids = new Set<string>();
  for (const value of list(record.extensions, 'extensions', 200)) {
    const entry = object(value, [
      'id',
      'title',
      'description',
      'icon',
      'version',
      'bundle_url',
      'sha256',
    ]);
    metadata(entry);
    text(entry.sha256, 'sha256', 64, /^[a-f0-9]{64}$/);
    text(entry.bundle_url, 'bundle_url', 2048);
    const address = new URL(entry.bundle_url);
    requireValue(
      address.origin === 'https://github.com' &&
        !address.username &&
        !address.password &&
        !address.search &&
        !address.hash &&
        /^\/knosh-app\/anana-marketplace\/releases\/download\/[^/]+\/[^/]+\.json$/.test(
          address.pathname,
        ),
      'bundle_url must be a version-pinned official marketplace release asset.',
    );
    const id = entry.id as string;
    requireValue(!ids.has(id), `Duplicate extension id: ${id}`);
    ids.add(id);
  }
}

export function assertTag(tag: string) {
  requireValue(/^v\d+\.\d+\.\d+$/.test(tag), 'Release tag must have the form v2.0.0.');
}

export function assertAssetSize(bytes: Uint8Array, name: string) {
  requireValue(bytes.byteLength <= assetByteLimit, `${name} exceeds ${assetByteLimit} bytes.`);
}
