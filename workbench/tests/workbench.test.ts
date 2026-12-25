import { describe, it, expect, afterEach } from 'vitest';
import http from 'node:http';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, statSync, readFileSync } from 'node:fs';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import {
  createWorkbenchStore,
  loadCatalogSpec,
  filterCatalog,
  DEFAULT_SHOWCASE
} from '../server/state.mjs';
import { createParser } from '@openuidev/lang-core';
import {
  startHttpBridge,
  isAllowedLoopbackHost
} from '../server/http-bridge.mjs';
import { captureSnapshot } from '../server/snapshot.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const workbenchRoot = resolve(__dirname, '..');
const htmlPath = resolve(workbenchRoot, 'dist', 'index.html');
const serverEntry = resolve(workbenchRoot, 'server', 'index.mjs');

function getRaw(url: string, headers: Record<string, string> = {}) {
  return new Promise<{ status: number; headers: http.IncomingHttpHeaders; body: string }>(
    (resolvePromise, rejectPromise) => {
      const req = http.request(url, { method: 'GET', headers }, (res) => {
        const chunks: Buffer[] = [];
        res.on('data', (c) => chunks.push(Buffer.from(c)));
        res.on('end', () => {
          resolvePromise({
            status: res.statusCode ?? 0,
            headers: res.headers,
            body: Buffer.concat(chunks).toString('utf8')
          });
        });
      });
      req.on('error', rejectPromise);
      req.end();
    }
  );
}

describe('PlibUI Workbench store & catalog', () => {
  it('loads the committed dist/openui-spec.json catalog with 24 components', () => {
    const spec = loadCatalogSpec();
    expect(spec.componentCount).toBe(24);
    expect(spec.components).toHaveLength(24);
  });

  it('parses every built-in DEFAULT_SHOWCASE variant with zero errors and catches schema typos', () => {
    const spec = loadCatalogSpec();
    const defs = Object.fromEntries(
      spec.components.map((c: { name: string; jsonSchema: unknown }) => [c.name, c.jsonSchema])
    );
    const parser = createParser({ $defs: defs });

    // Negative guard: swapped (name, type) arguments on Input MUST fail validation
    const badParsed = parser.parse('root = Input("Workspace title", "title", "text")');
    const badErrors = (badParsed.meta.errors ?? []).filter(
      (e: { severity?: string }) => e.severity !== 'warning'
    );
    expect(badErrors.length).toBeGreaterThan(0);

    for (const variant of DEFAULT_SHOWCASE.variants) {
      const parsed = parser.parse(variant.openui);
      expect(parsed.root, `${variant.id} failed to parse`).toBeTruthy();
      expect(parsed.meta.unresolved, `${variant.id} had unresolved refs`).toEqual([]);
      const fatalErrors = (parsed.meta.errors ?? []).filter(
        (e: { severity?: string }) => e.severity !== 'warning'
      );
      expect(fatalErrors, `${variant.id} schema/parse errors`).toEqual([]);
    }
  });

  it('filters components by category and query', () => {
    const spec = loadCatalogSpec();
    const forms = filterCatalog(spec, { category: 'Forms' });
    expect(forms.matchedCount).toBeGreaterThanOrEqual(4);
    expect(forms.components.every((c: { category: string }) => c.category === 'Forms')).toBe(true);

    const dp = filterCatalog(spec, { query: 'DatePicker' });
    expect(dp.matchedCount).toBe(1);
    expect(dp.components[0].name).toBe('DatePicker');
    expect(dp.components[0].jsonSchema).toBeUndefined();

    const withSchema = filterCatalog(spec, { query: 'DatePicker', includeSchemas: true });
    expect(withSchema.components[0].jsonSchema).toBeTruthy();
  });

  it('deduplicates variant ids and updates revision cleanly', () => {
    const store = createWorkbenchStore();
    const initial = store.getState();
    expect(initial.variants.length).toBe(2);
    expect(initial.revision).toBe(1);

    const next = store.update({
      title: 'Checkout Flow',
      variants: [
        { label: 'Option A', openui: 'root = Stack("column", 2, "stretch", "start", "div", [])' },
        { label: 'Option A', openui: 'root = Card("Card B")' }
      ],
      theme: 'dark',
      preset: 'soft-glass',
      viewport: '375px'
    });

    expect(next.revision).toBe(2);
    expect(next.theme).toBe('dark');
    expect(next.preset).toBe('soft-glass');
    expect(next.viewport).toBe('375px');
    expect(new Set(next.variants.map((v: { id: string }) => v.id)).size).toBe(2);
  });
});

describe('PlibUI Workbench HTTP+SSE loopback bridge (D8)', () => {
  let activeBridge: Awaited<ReturnType<typeof startHttpBridge>> | null = null;

  afterEach(async () => {
    if (activeBridge) {
      await activeBridge.close();
      activeBridge = null;
    }
  });

  it('refuses non-127.0.0.1 bind hosts', () => {
    const store = createWorkbenchStore();
    const catalogSpec = loadCatalogSpec();
    expect(() => startHttpBridge({ store, catalogSpec, host: '0.0.0.0' })).toThrow(/127\.0\.0\.1/);
  });

  it('validates loopback Host headers against DNS rebinding', () => {
    expect(isAllowedLoopbackHost('127.0.0.1:5190')).toBe(true);
    expect(isAllowedLoopbackHost('localhost:3000')).toBe(true);
    expect(isAllowedLoopbackHost('[::1]:8080')).toBe(true);
    expect(isAllowedLoopbackHost('evil.example.com')).toBe(false);
    expect(isAllowedLoopbackHost('')).toBe(false);
  });

  it('serves /health, /api/state, /api/components, blocks foreign Host, and streams SSE updates', async () => {
    const store = createWorkbenchStore();
    const catalogSpec = loadCatalogSpec();
    activeBridge = await startHttpBridge({ store, catalogSpec, port: 0 });
    expect(activeBridge.url.startsWith('http://127.0.0.1:')).toBe(true);

    const health = await getRaw(`${activeBridge.url}/health`);
    expect(health.status).toBe(200);
    expect(JSON.parse(health.body).ok).toBe(true);

    const forbidden = await getRaw(`${activeBridge.url}/health`, { Host: 'evil.example.com' });
    expect(forbidden.status).toBe(403);

    const comps = await getRaw(`${activeBridge.url}/api/components`);
    expect(comps.status).toBe(200);
    expect(JSON.parse(comps.body).componentCount).toBe(24);

    // Subscribe to SSE and verify live update arrives
    const receivedEvents: string[] = [];
    await new Promise<void>((resolvePromise, rejectPromise) => {
      const req = http.get(`${activeBridge!.url}/events`, (res) => {
        expect(res.headers['content-type']).toContain('text/event-stream');
        let buffer = '';
        res.on('data', (chunk) => {
          buffer += chunk.toString('utf8');
          const matches = buffer.match(/event: state\ndata: (.+)\n\n/g);
          if (matches) {
            for (const m of matches) receivedEvents.push(m);
            if (receivedEvents.length === 1) {
              store.update({ title: 'Live SSE Push' });
            }
            if (receivedEvents.length >= 2) {
              req.destroy();
              resolvePromise();
            }
          }
        });
      });
      req.on('error', () => {
        if (receivedEvents.length >= 2) resolvePromise();
        else rejectPromise(new Error('SSE stream errored before update'));
      });
    });

    expect(receivedEvents.some((e) => e.includes('Live SSE Push'))).toBe(true);
  });

  it('produces a single-file bundle under 10 MiB with zero external scripts/styles', () => {
    expect(existsSync(htmlPath), 'Run npm run build in workbench/ first').toBe(true);
    const bytes = statSync(htmlPath).size;
    expect(bytes).toBeGreaterThan(10_000);
    expect(bytes).toBeLessThan(10 * 1024 * 1024);

    const html = readFileSync(htmlPath, 'utf8');
    expect(html).not.toMatch(/<script[^>]+src=["']https?:/i);
    expect(html).not.toMatch(/<link[^>]+href=["']https?:/i);
    expect(html).not.toMatch(/prefers-color-scheme\s*:\s*dark/i);
  });
});

describe('PlibUI Workbench optional Playwright snapshot fallback', () => {
  it('returns structured error instead of throwing when Playwright is unavailable', async () => {
    const result = await captureSnapshot({
      url: 'http://127.0.0.1:59999',
      playwrightLoader: async () => null
    });
    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/Playwright Chromium is not installed/);
  });
});

describe('PlibUI Workbench MCP stdio protocol handshake', () => {
  it('exposes ui://plibui/workbench.html, preview_ui, list_components, and app-only get_workbench_state', async () => {
    const transport = new StdioClientTransport({
      command: process.execPath,
      args: [serverEntry],
      env: {
        ...process.env,
        PLIBUI_WORKBENCH_NO_OPEN: '1',
        PLIBUI_WORKBENCH_PORT: '0'
      }
    });

    const client = new Client({ name: 'workbench-test-client', version: '1.0.0' }, {});
    await client.connect(transport);

    try {
      const resources = await client.listResources();
      const wbRes = resources.resources.find((r) => r.uri === 'ui://plibui/workbench.html');
      expect(wbRes).toBeTruthy();
      expect(wbRes?.mimeType).toBe('text/html;profile=mcp-app');

      const readRes = await client.readResource({ uri: 'ui://plibui/workbench.html' });
      expect(readRes.contents[0].mimeType).toBe('text/html;profile=mcp-app');
      expect('text' in readRes.contents[0] && readRes.contents[0].text.length).toBeGreaterThan(10_000);

      const tools = await client.listTools();
      const names = tools.tools.map((t) => t.name);
      expect(names).toContain('preview_ui');
      expect(names).toContain('list_components');

      const listRes = await client.callTool({
        name: 'list_components',
        arguments: { category: 'Overlays' }
      });
      expect(listRes.isError).toBeFalsy();
      expect(JSON.stringify(listRes.content)).toContain('Modal');

      // Empty entrypoint launch ({}) must succeed cleanly
      const emptyPreview = await client.callTool({
        name: 'preview_ui',
        arguments: {}
      });
      expect(emptyPreview.isError).toBeFalsy();
      const structured = emptyPreview.structuredContent as Record<string, unknown>;
      expect(structured.liveUrl).toMatch(/^http:\/\/127\.0\.0\.1:\d+$/);

      const customPreview = await client.callTool({
        name: 'preview_ui',
        arguments: {
          title: 'MCP Test Preview',
          variants: [
            { label: 'Compact', openui: 'root = StatCard("Score", 98, "+4", "up", "test")' },
            { label: 'Detailed', openui: 'root = Card("Detail", "Second variant")' }
          ],
          theme: 'dark',
          preset: 'soft-glass',
          viewport: '375px'
        }
      });
      expect(customPreview.isError).toBeFalsy();
      const customStructured = customPreview.structuredContent as Record<string, unknown>;
      expect(customStructured.title).toBe('MCP Test Preview');
      expect(customStructured.theme).toBe('dark');
      expect(customStructured.preset).toBe('soft-glass');
      expect(customStructured.viewport).toBe('375px');
    } finally {
      await client.close();
    }
  });
});
