import axe, { type AxeResults, type RunOptions } from 'axe-core';
import { expect } from 'vitest';

export async function expectNoA11yViolations(
  container: Element | Document = document.body,
  options: RunOptions = {}
): Promise<AxeResults> {
  const isJsdom = typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent);
  const results = await axe.run(container, {
    ...options,
    rules: {
      // Isolated component mounts (including portals appended to <body>) do not wrap in page landmarks.
      region: { enabled: false },
      // jsdom does not compute layout/real CSS custom-property colors; contrast is verified
      // both by scripts/check-contrast.mjs and by real browser tests (vitest.browser.config.ts).
      ...(isJsdom ? { 'color-contrast': { enabled: false } } : {}),
      ...(options.rules ?? {})
    }
  });

  if (results.violations.length > 0) {
    const summary = results.violations
      .map((v) => `${v.id} (${v.impact ?? 'unknown'}): ${v.help} — ${v.nodes.length} node(s)`)
      .join('\n');
    expect.fail(`Expected zero axe violations, found:\n${summary}`);
  }
  return results;
}
