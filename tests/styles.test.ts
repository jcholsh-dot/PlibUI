import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const cssPath = resolve(process.cwd(), 'dist/styles.css');
const css = readFileSync(cssPath, 'utf8');
const stripped = css.replace(/\/\*[\s\S]*?\*\//g, '');

describe('compiled dist/styles.css contract (D3, D4, D5)', () => {
  it('is non-empty and self-contained without Tailwind directives', () => {
    expect(css.length).toBeGreaterThan(2000);
    expect(stripped).not.toMatch(/@tailwind\s+/i);
    expect(stripped).not.toMatch(/@apply\s+/i);
  });

  it('never uses prefers-color-scheme: dark', () => {
    expect(stripped).not.toMatch(/prefers-color-scheme\s*:\s*dark/i);
  });

  it('defines light and manual dark --ui-* tokens plus soft-glass preset', () => {
    expect(stripped).toContain('--ui-bg:');
    expect(stripped).toContain('--ui-primary:');
    expect(stripped).toContain('.dark,');
    expect(stripped).toContain("[data-theme='dark']");
    expect(stripped).toContain("[data-ui-preset='soft-glass']");
  });

  it('enforces >=44px mobile touch target token default and desktop override', () => {
    expect(stripped).toMatch(/--ui-control-h-md:\s*44px/);
    expect(stripped).toMatch(/--ui-control-h-sm:\s*44px/);
    expect(stripped).toMatch(/@media\s*\(min-width:\s*1024px\)/);
  });
});
