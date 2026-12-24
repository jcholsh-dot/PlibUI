#!/usr/bin/env node
import { loadCatalogSpec, createWorkbenchStore } from './state.mjs';
import { startHttpBridge } from './http-bridge.mjs';
import { startMcpServer } from './mcp-server.mjs';

const catalogSpec = loadCatalogSpec();
const store = createWorkbenchStore();
const httpBridge = await startHttpBridge({ store, catalogSpec });
const mcp = await startMcpServer({ store, catalogSpec, httpBridge });

let closing = false;
async function shutdown() {
  if (closing) return;
  closing = true;
  await mcp.close().catch(() => {});
  await httpBridge.close().catch(() => {});
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
process.stdin.on('close', shutdown);
