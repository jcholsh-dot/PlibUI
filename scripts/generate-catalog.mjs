import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const { CATALOG_ENTRIES } = await import('../dist/src/openui/catalog-meta.js');
const { OPENUI_EXCLUSIONS } = await import('../dist/src/openui/exclusions.js');
const pkg = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));

function schemaToJson(schema) {
  return z.toJSONSchema(schema, { unrepresentable: 'any' });
}

function summarizeType(propSchema) {
  if (!propSchema || typeof propSchema !== 'object') return 'unknown';
  if (Array.isArray(propSchema.enum)) return propSchema.enum.map((v) => JSON.stringify(v)).join(' | ');
  if (Array.isArray(propSchema.anyOf)) return propSchema.anyOf.map(summarizeType).join(' | ');
  if (Array.isArray(propSchema.oneOf)) return propSchema.oneOf.map(summarizeType).join(' | ');
  if (propSchema.const !== undefined) return JSON.stringify(propSchema.const);
  if (propSchema.type === 'array') {
    return `${summarizeType(propSchema.items)}[]`;
  }
  return typeof propSchema.type === 'string' ? propSchema.type : 'any';
}

const components = CATALOG_ENTRIES.map((entry) => {
  const jsonSchema = schemaToJson(entry.schema);
  const properties = jsonSchema.properties ?? {};
  const required = new Set(Array.isArray(jsonSchema.required) ? jsonSchema.required : []);
  const props = Object.entries(properties).map(([name, def]) => ({
    name,
    type: summarizeType(def),
    required: required.has(name),
    description: typeof def?.description === 'string' ? def.description : ''
  }));
  return {
    name: entry.name,
    category: entry.category,
    foundation: entry.foundation,
    description: entry.description,
    hasChildren: entry.hasChildren,
    example: entry.example,
    props,
    jsonSchema
  };
});

const spec = {
  name: pkg.name,
  version: pkg.version,
  componentCount: components.length,
  exclusions: OPENUI_EXCLUSIONS,
  components
};

const lines = [
  `# PlibUI Component Catalog (v${pkg.version})`,
  '',
  'Auto-generated from Zod schemas via `scripts/generate-catalog.mjs`. Do not edit by hand.',
  '',
  `Total components: **${components.length}** · Exclusions: **${Object.keys(OPENUI_EXCLUSIONS).length}**`,
  '',
  '| Component | Category | Foundation | Description |',
  '|---|---|---|---|',
  ...components.map((c) => `| \`${c.name}\` | ${c.category} | ${c.foundation} | ${c.description} |`),
  ''
];

for (const c of components) {
  lines.push(`## ${c.name}`, '', c.description, '');
  lines.push(`- **Category:** ${c.category} · **Foundation:** \`${c.foundation}\` · **Children:** ${c.hasChildren ? 'yes' : 'no'}`);
  lines.push('', '| Prop (positional order) | Type | Required | Description |', '|---|---|---|---|');
  for (const p of c.props) {
    lines.push(`| \`${p.name}\` | \`${p.type.replace(/\|/g, '\\|')}\` | ${p.required ? 'yes' : 'no'} | ${p.description} |`);
  }
  lines.push('', '```text', c.example, '```', '');
}

const catalogMd = `${lines.join('\n')}`;
const specJson = `${JSON.stringify(spec, null, 2)}\n`;

const catalogPath = resolve(root, 'dist/catalog.md');
const specPath = resolve(root, 'dist/openui-spec.json');

await mkdir(dirname(catalogPath), { recursive: true });
await writeFile(catalogPath, catalogMd, 'utf8');
await writeFile(specPath, specJson, 'utf8');

console.log(`Generated dist/catalog.md (${Buffer.byteLength(catalogMd, 'utf8')} bytes) and dist/openui-spec.json (${Buffer.byteLength(specJson, 'utf8')} bytes) for ${components.length} components.`);
