import { mkdirSync, statSync, existsSync, readdirSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { REPO_ROOT } from './state.mjs';

function slugify(value) {
  return String(value || 'preview')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'preview';
}

/**
 * Dynamically locate Playwright without forcing workbench installs to pull browser binaries.
 */
export async function loadPlaywright(customLoader) {
  if (customLoader) return customLoader();
  try {
    return await import('playwright');
  } catch {
    // Fall back to the parent PlibUI package's devDependency if installed locally.
    const req = createRequire(resolve(REPO_ROOT, 'package.json'));
    try {
      return req('playwright');
    } catch {
      return null;
    }
  }
}

/**
 * Locate an already-installed Chromium executable in the standard Playwright cache
 * when the current Playwright package pin differs from cached browser revisions.
 */
function findCachedChromiumExecutable() {
  const roots = [
    process.env.PLAYWRIGHT_BROWSERS_PATH,
    process.env.LOCALAPPDATA ? join(process.env.LOCALAPPDATA, 'ms-playwright') : null,
    join(homedir(), 'Library', 'Caches', 'ms-playwright'),
    join(homedir(), '.cache', 'ms-playwright')
  ].filter(Boolean);

  for (const root of roots) {
    if (!existsSync(root)) continue;
    const dirs = readdirSync(root)
      .filter((d) => /^chromium(?:_headless_shell)?-\d+$/.test(d))
      .sort()
      .reverse();
    for (const dir of dirs) {
      const candidates = [
        join(root, dir, 'chrome-headless-shell-win64', 'chrome-headless-shell.exe'),
        join(root, dir, 'chrome-win64', 'chrome.exe'),
        join(root, dir, 'chrome-win', 'chrome.exe'),
        join(root, dir, 'chrome-linux', 'chrome'),
        join(root, dir, 'chrome-mac', 'Chromium.app', 'Contents', 'MacOS', 'Chromium')
      ];
      for (const candidate of candidates) {
        if (existsSync(candidate)) return candidate;
      }
    }
  }
  return null;
}

/**
 * Capture an optional local PNG snapshot of the active Workbench canvas.
 */
export async function captureSnapshot({
  url,
  title = 'preview',
  variantId,
  theme = 'light',
  preset = 'default',
  viewport = '1280px',
  outputDir = join(tmpdir(), 'plibui-workbench-snapshots'),
  playwrightLoader
}) {
  const pw = await loadPlaywright(playwrightLoader);
  if (!pw?.chromium) {
    return {
      ok: false,
      error:
        'Playwright Chromium is not installed. Run "npx playwright install chromium" (or skip snapshot: true) to enable PNG snapshots.'
    };
  }

  const width = viewport === '375px' ? 375 : 1280;
  const height = viewport === '375px' ? 812 : 800;

  mkdirSync(outputDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filePath = join(outputDir, `${stamp}-${slugify(title)}-${viewport}-${theme}.png`);

  const target = new URL(url);
  target.searchParams.set('mode', 'snapshot');
  if (variantId) target.searchParams.set('variant', variantId);
  target.searchParams.set('theme', theme);
  target.searchParams.set('preset', preset);
  target.searchParams.set('viewport', viewport);

  let browser;
  try {
    try {
      browser = await pw.chromium.launch({ headless: true });
    } catch (launchErr) {
      const msg = launchErr instanceof Error ? launchErr.message : String(launchErr);
      const cached = msg.includes("Executable doesn't exist")
        ? findCachedChromiumExecutable()
        : null;
      if (!cached) throw launchErr;
      browser = await pw.chromium.launch({ headless: true, executablePath: cached });
    }
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto(target.toString(), { waitUntil: 'load', timeout: 15_000 });
    await page.waitForSelector('[data-workbench-ready="true"]', { timeout: 10_000 });
    await page.waitForTimeout(150);
    await page.screenshot({ path: filePath, fullPage: true });
    const info = statSync(filePath);
    return {
      ok: true,
      path: filePath,
      width,
      height,
      bytes: info.size
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : String(err)
    };
  } finally {
    if (browser) {
      await browser.close().catch(() => {});
    }
  }
}
