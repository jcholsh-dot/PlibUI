import { readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

function parseHex(hex) {
  const clean = hex.trim().replace('#', '');
  if (!/^[0-9a-f]{6}$/i.test(clean)) return null;
  return [
    parseInt(clean.slice(0, 2), 16) / 255,
    parseInt(clean.slice(2, 4), 16) / 255,
    parseInt(clean.slice(4, 6), 16) / 255
  ];
}

function luminance(rgb) {
  const [r, g, b] = rgb.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const la = luminance(parseHex(a));
  const lb = luminance(parseHex(b));
  const [hi, lo] = la >= lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

function extractVars(block) {
  const vars = {};
  const re = /(--ui-[a-z0-9-]+)\s*:\s*([^;]+);/gi;
  let m;
  while ((m = re.exec(block)) !== null) {
    vars[m[1]] = m[2].trim();
  }
  return vars;
}

const css = await readFile(resolve(root, 'src/lib/styles/tokens.css'), 'utf8');
const lightBlock = css.match(/:root\s*\{([\s\S]*?)\n\}/)?.[1] ?? '';
const darkBlock = css.match(/\.dark,[\s\S]*?\{([\s\S]*?)\n\}/)?.[1] ?? '';

const light = extractVars(lightBlock);
const dark = extractVars(darkBlock);

const pairs = [
  ['--ui-text', '--ui-bg', 4.5],
  ['--ui-text', '--ui-surface', 4.5],
  ['--ui-text-muted', '--ui-bg', 4.5],
  ['--ui-text-muted', '--ui-surface', 4.5],
  ['--ui-text-label', '--ui-bg', 4.5],
  ['--ui-text-label', '--ui-surface', 4.5],
  ['--ui-text-heading', '--ui-surface', 4.5],
  ['--ui-primary', '--ui-bg', 4.5],
  ['--ui-primary', '--ui-surface', 4.5],
  ['--ui-on-primary', '--ui-primary', 4.5],
  ['--ui-on-primary-soft', '--ui-primary-soft', 4.5],
  ['--ui-on-secondary', '--ui-secondary', 4.5],
  ['--ui-on-secondary-soft', '--ui-secondary-soft', 4.5],
  ['--ui-on-success', '--ui-success', 4.5],
  ['--ui-on-success-soft', '--ui-success-soft', 4.5],
  ['--ui-on-warning', '--ui-warning', 4.5],
  ['--ui-on-warning-soft', '--ui-warning-soft', 4.5],
  ['--ui-on-danger', '--ui-danger', 4.5],
  ['--ui-on-danger-soft', '--ui-danger-soft', 4.5],
  ['--ui-on-info', '--ui-info', 4.5],
  ['--ui-on-info-soft', '--ui-info-soft', 4.5],
  ['--ui-border-strong', '--ui-bg', 3.0],
  ['--ui-border-strong', '--ui-surface', 3.0]
];

const failures = [];
for (const [modeName, tokens] of [['light', light], ['dark', dark]]) {
  for (const [fg, bg, min] of pairs) {
    const fgVal = tokens[fg];
    const bgVal = tokens[bg];
    if (!fgVal || !bgVal) {
      failures.push(`${modeName}: missing ${fg} or ${bg}`);
      continue;
    }
    const ratio = contrast(fgVal, bgVal);
    if (ratio < min) {
      failures.push(`${modeName}: ${fg} (${fgVal}) on ${bg} (${bgVal}) = ${ratio.toFixed(2)}:1 < ${min}:1`);
    }
  }
}

if (failures.length > 0) {
  console.error('Token contrast check FAILED:');
  for (const f of failures) console.error('  -', f);
  process.exit(1);
}

console.log(`Contrast check passed (${pairs.length * 2} light+dark pairs meet WCAG AA).`);
