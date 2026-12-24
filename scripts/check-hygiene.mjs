import { readdir, readFile } from 'node:fs/promises';
import { resolve, join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const IGNORE_DIRS = new Set(['node_modules', '.git', '.svelte-kit', 'dist', 'build', 'coverage', 'tmp']);
const TEXT_EXT = /\.(?:svelte|ts|js|mjs|cjs|css|json|md|html|yml|yaml)$/i;

// Public-repo hygiene: reject project-specific domain terms, internal hostnames, or secrets.
const FORBIDDEN_PATTERNS = [
  { name: 'pylos reference', re: /\bpylos\b/i },
  { name: 'aquapulse/aquapluse reference', re: /\baquapuls?e\b/i },
  { name: 'swimdb reference', re: /\bswimdb\b/i },
  { name: 'supabase project ref (staging)', re: /haojqcvnihzgkychnfsq/i },
  { name: 'supabase project ref (prod)', re: /ddhfhxlyeusaqufdtrwi/i },
  { name: 'thesys api key requirement', re: /THESYS_API_KEY/ },
  { name: 'prefers-color-scheme dark', re: /prefers-color-scheme\s*:\s*dark/i },
  { name: 'club domain term', re: /\b(?:marlins|splash-demo|popia)\b/i }
];

// Core library files must never import @openuidev/* (D1)
const OPENUI_IMPORT_RE = /from\s+['"]@openuidev\/|import\s*\(\s*['"]@openuidev\//;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (TEXT_EXT.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const files = await walk(root);
const failures = [];

for (const full of files) {
  const rel = relative(root, full).replace(/\\/g, '/');
  // Skip this script itself when checking forbidden strings
  if (rel === 'scripts/check-hygiene.mjs') continue;

  const content = await readFile(full, 'utf8');
  for (const rule of FORBIDDEN_PATTERNS) {
    // Allow mentioning prefers-color-scheme: dark inside explanatory comments ONLY in docs/tests?
    // Keep strict for src/ and dist/; only skip docs/README if needed.
    if (rule.name === 'prefers-color-scheme dark') {
      if (rel.startsWith('tests/') || rel.endsWith('.md') || rel === 'scripts/build-css.mjs' || rel === '.github/workflows/ci.yml') continue;
      // Ignore comments mentioning the rule in CSS/JS
      const stripped = content.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
      if (rule.re.test(stripped)) {
        failures.push(`${rel}: forbidden ${rule.name}`);
      }
      continue;
    }
    if (rule.name === 'thesys api key requirement') {
      if (rel.endsWith('.md')) continue;
    }
    if (rule.re.test(content)) {
      failures.push(`${rel}: forbidden ${rule.name}`);
    }
  }

  // Enforce D1: zero @openuidev/* imports inside core src/lib/ (outside src/lib/openui/)
  if (rel.startsWith('src/lib/') && !rel.startsWith('src/lib/openui/')) {
    if (OPENUI_IMPORT_RE.test(content)) {
      failures.push(`${rel}: core library MUST NOT import @openuidev/* (D1)`);
    }
  }
}

if (failures.length > 0) {
  console.error('Public-repo hygiene check FAILED:');
  for (const f of failures) console.error('  -', f);
  process.exit(1);
}

console.log(`Hygiene check passed (${files.length} files scanned).`);
