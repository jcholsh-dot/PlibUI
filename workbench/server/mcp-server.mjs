import { spawn } from 'node:child_process';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  registerAppTool,
  registerAppResource,
  RESOURCE_MIME_TYPE
} from '@modelcontextprotocol/ext-apps/server';
import { z } from 'zod';
import { PreviewInputSchema, filterCatalog } from './state.mjs';
import { readAppHtml } from './http-bridge.mjs';
import { captureSnapshot } from './snapshot.mjs';

export const APP_URI = 'ui://plibui/workbench.html';
const MAX_RESULT_BYTES = 1024 * 1024; // 1 MiB trajectory step cap

function openLocalBrowser(url) {
  if (process.env.PLIBUI_WORKBENCH_NO_OPEN === '1') return;
  if (!url.startsWith('http://127.0.0.1:')) return;
  const cmd =
    process.platform === 'win32'
      ? ['cmd', ['/c', 'start', '', url]]
      : process.platform === 'darwin'
        ? ['open', [url]]
        : ['xdg-open', [url]];
  try {
    const child = spawn(cmd[0], cmd[1], {
      detached: true,
      stdio: 'ignore',
      windowsHide: true
    });
    child.unref();
  } catch {
    // Non-fatal; caller still receives the 127.0.0.1 URL in content.
  }
}

/**
 * Create and configure the local PlibUI Workbench MCP server.
 */
export function createMcpServer({ store, catalogSpec, httpBridge, playwrightLoader }) {
  const server = new McpServer({
    name: 'plibui-workbench',
    version: '0.3.0'
  });

  registerAppResource(
    server,
    'PlibUI Workbench',
    APP_URI,
    {
      description: 'Single-file local PlibUI OpenUI Lang preview workbench (Option A).',
      mimeType: RESOURCE_MIME_TYPE,
      _meta: {
        ui: {
          prefersBorder: false
        }
      }
    },
    async () => {
      const { html } = readAppHtml();
      return {
        contents: [
          {
            uri: APP_URI,
            mimeType: RESOURCE_MIME_TYPE,
            text: html,
            _meta: {
              ui: {
                prefersBorder: false
              }
            }
          }
        ]
      };
    }
  );

  registerAppTool(
    server,
    'preview_ui',
    {
      title: 'PlibUI Workbench',
      description:
        'Render one or more UI variants written in OpenUI Lang with real PlibUI Svelte 5 components in the local workbench (native MCP App + 127.0.0.1 live SSE tab + optional PNG snapshot). Zero external API keys.',
      inputSchema: PreviewInputSchema.shape,
      _meta: {
        ui: {
          resourceUri: APP_URI
        },
        'com.google.antigravity/ui': {
          entrypoints: [
            { type: 'aux_pane', title: 'PlibUI Workbench' },
            { type: 'global', title: 'PlibUI Workbench' }
          ]
        }
      }
    },
    async (args = {}) => {
      const wantsSnapshot = Boolean(args.snapshot);
      const nextState = store.update(args);
      const url = httpBridge?.url ?? null;

      if (url && args.mode === 'browser') {
        openLocalBrowser(url);
      }

      let snapshotResult = null;
      if (wantsSnapshot && url) {
        snapshotResult = await captureSnapshot({
          url,
          title: nextState.title,
          variantId: nextState.activeVariantId,
          theme: nextState.theme,
          preset: nextState.preset,
          viewport: nextState.viewport,
          playwrightLoader
        });
      }

      const summaryLines = [
        `Preview updated: "${nextState.title}" (rev ${nextState.revision})`,
        `Variants (${nextState.variants.length}): ${nextState.variants.map((v) => v.label).join(' | ')}`,
        `Viewport: ${nextState.viewport} · Theme: ${nextState.theme} · Preset: ${nextState.preset}`
      ];
      if (url) {
        summaryLines.push(`Live canvas (127.0.0.1 only): ${url}`);
      }
      if (snapshotResult?.ok) {
        summaryLines.push(
          `PNG snapshot: ${snapshotResult.path} (${snapshotResult.width}x${snapshotResult.height}, ${snapshotResult.bytes} bytes)`
        );
      } else if (snapshotResult && !snapshotResult.ok) {
        summaryLines.push(`PNG snapshot unavailable: ${snapshotResult.error}`);
      }

      const structured = {
        ...nextState,
        liveUrl: url,
        snapshot: snapshotResult
      };
      const payloadBytes = Buffer.byteLength(JSON.stringify(structured), 'utf8');

      return {
        content: [{ type: 'text', text: summaryLines.join('\n') }],
        structuredContent:
          payloadBytes < MAX_RESULT_BYTES
            ? structured
            : {
                truncated: true,
                revision: nextState.revision,
                liveUrl: url,
                note: 'State exceeds 1 MiB trajectory cap; app should call get_workbench_state.'
              }
      };
    }
  );

  server.registerTool(
    'list_components',
    {
      title: 'List PlibUI components',
      description:
        'List exported PlibUI Svelte 5 primitives, props, categories, foundations, and OpenUI Lang examples from dist/openui-spec.json.',
      inputSchema: {
        category: z.string().optional().describe('Optional category filter (e.g. Forms, Overlays).'),
        query: z.string().optional().describe('Optional substring filter over name/description.'),
        includeSchemas: z
          .boolean()
          .optional()
          .describe('Include full Draft 2020-12 JSON schemas (default false to save tokens).')
      }
    },
    async (args = {}) => {
      const result = filterCatalog(catalogSpec, args);
      const lines = [
        `PlibUI v${result.version}: ${result.matchedCount}/${result.totalComponents} components`,
        ...result.components.map(
          (c) => `- ${c.name} (${c.category}, ${c.foundation}): ${c.description}\n  Example: ${c.example}`
        )
      ];
      return {
        content: [{ type: 'text', text: lines.join('\n') }],
        structuredContent: result
      };
    }
  );

  // App-only helper for initial entrypoint launches ({}) and >1 MiB states.
  registerAppTool(
    server,
    'get_workbench_state',
    {
      title: 'Get workbench state',
      description: 'Internal app-only tool returning current preview state and live URL.',
      inputSchema: {},
      _meta: {
        ui: {
          visibility: ['app']
        }
      }
    },
    async () => {
      const state = store.getState();
      return {
        content: [{ type: 'text', text: `Workbench revision ${state.revision}` }],
        structuredContent: {
          ...state,
          liveUrl: httpBridge?.url ?? null
        }
      };
    }
  );

  return server;
}

/**
 * Connect the PlibUI Workbench MCP server to stdio transport.
 */
export async function startMcpServer({ store, catalogSpec, httpBridge, playwrightLoader }) {
  const server = createMcpServer({ store, catalogSpec, httpBridge, playwrightLoader });
  const transport = new StdioServerTransport();
  await server.connect(transport);
  return {
    server,
    transport,
    close: async () => {
      await server.close();
    }
  };
}
