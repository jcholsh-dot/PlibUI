import { readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const indexSrc = await readFile(resolve(root, 'src/lib/index.ts'), 'utf8');
const exportedComponents = [];
const exportRe = /export\s+\{\s*default\s+as\s+([A-Za-z0-9_]+)\s*\}\s+from\s+['"]\.\/components\/[^'"]+\.svelte['"]/g;
let m;
while ((m = exportRe.exec(indexSrc)) !== null) {
  exportedComponents.push(m[1]);
}

const { CATALOG_ENTRIES } = await import('../dist/src/openui/catalog-meta.js');
const { OPENUI_EXCLUSIONS } = await import('../dist/src/openui/exclusions.js');
const specDisk = await readFile(resolve(root, 'dist/openui-spec.json'), 'utf8');
const catalogDisk = await readFile(resolve(root, 'dist/catalog.md'), 'utf8');
const spec = JSON.parse(specDisk);

const failures = [];
const registered = new Set(CATALOG_ENTRIES.map((c) => c.name));
const specNames = new Set((spec.components ?? []).map((c) => c.name));

for (const name of exportedComponents) {
  const excludedReason = OPENUI_EXCLUSIONS[name];
  if (excludedReason !== undefined) {
    if (!excludedReason.startsWith('openui-exclude:')) {
      failures.push(`${name}: exclusion must start with "openui-exclude: <reason>"`);
    }
    continue;
  }
  if (!registered.has(name)) {
    failures.push(`${name}: exported from src/lib/index.ts without OpenUI adapter entry or openui-exclude`);
  }
  if (!specNames.has(name)) {
    failures.push(`${name}: missing from dist/openui-spec.json`);
  }
}

for (const name of registered) {
  if (!exportedComponents.includes(name)) {
    failures.push(`${name}: registered in catalog-meta.ts but not exported from src/lib/index.ts`);
  }
}

// Freshness check: verify Zod JSON schemas match disk spec
const pkg = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
if (spec.version !== pkg.version) {
  failures.push(`dist/openui-spec.json version (${spec.version}) != package.json version (${pkg.version})`);
}
if (!catalogDisk.includes(`# PlibUI Component Catalog (v${pkg.version})`)) {
  failures.push(`dist/catalog.md version header out of date (expected v${pkg.version})`);
}
for (const entry of CATALOG_ENTRIES) {
  const expectedJson = JSON.stringify(z.toJSONSchema(entry.schema, { unrepresentable: 'any' }));
  const onDisk = spec.components.find((c) => c.name === entry.name);
  if (!onDisk || JSON.stringify(onDisk.jsonSchema) !== expectedJson) {
    failures.push(`${entry.name}: dist/openui-spec.json schema is stale — run npm run catalog:generate`);
  }
}

if (failures.length > 0) {
  console.error('Catalog parity & freshness check FAILED:');
  for (const f of failures) console.error('  -', f);
  process.exit(1);
}

console.log(`Catalog parity & freshness check passed (${exportedComponents.length} exported components, ${registered.size} OpenUI entries, ${Object.keys(OPENUI_EXCLUSIONS).length} exclusions).`);
