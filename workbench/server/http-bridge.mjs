import http from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { WORKBENCH_ROOT } from './state.mjs';

const LOOPBACK_HOSTS = new Set(['127.0.0.1', 'localhost']);
const DEFAULT_HTML_PATH = resolve(WORKBENCH_ROOT, 'dist', 'index.html');
const MAX_APP_BYTES = 10 * 1024 * 1024; // 10 MiB SEP-1865 limit

/**
 * Verify that an HTTP Host header strictly targets loopback (DNS rebinding guard).
 */
export function isAllowedLoopbackHost(hostHeader) {
  if (!hostHeader || typeof hostHeader !== 'string') return false;
  const trimmed = hostHeader.trim().toLowerCase();
  const hostname = trimmed.startsWith('[')
    ? trimmed.slice(0, trimmed.indexOf(']') + 1)
    : trimmed.split(':')[0];
  return LOOPBACK_HOSTS.has(hostname) || hostname === '[::1]';
}

/**
 * Read and verify the bundled single-file MCP App HTML document.
 */
export function readAppHtml(htmlPath = process.env.PLIBUI_WORKBENCH_HTML || DEFAULT_HTML_PATH) {
  if (!existsSync(htmlPath)) {
    throw new Error(
      `Missing bundled Workbench HTML at ${htmlPath}. Run "npm run build" in workbench/ first.`
    );
  }
  const html = readFileSync(htmlPath, 'utf8');
  const bytes = Buffer.byteLength(html, 'utf8');
  if (bytes === 0) {
    throw new Error(`Bundled Workbench HTML at ${htmlPath} is empty.`);
  }
  if (bytes >= MAX_APP_BYTES) {
    throw new Error(
      `Bundled Workbench HTML exceeds 10 MiB MCP App limit (${bytes} bytes).`
    );
  }
  return { html, bytes, path: htmlPath };
}

/**
 * Start a strictly 127.0.0.1-bound HTTP + SSE bridge server for browser previewing.
 */
export function startHttpBridge({
  store,
  catalogSpec,
  port = Number(process.env.PLIBUI_WORKBENCH_PORT ?? 0),
  host = '127.0.0.1',
  htmlPath = process.env.PLIBUI_WORKBENCH_HTML || DEFAULT_HTML_PATH
}) {
  if (host !== '127.0.0.1') {
    throw new Error(`Security violation: workbench HTTP bridge MUST bind to 127.0.0.1, got "${host}".`);
  }
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error(`Invalid port: ${port}`);
  }

  /** @type {Set<http.ServerResponse>} */
  const sseClients = new Set();

  function broadcastState(nextState) {
    const payload = `event: state\ndata: ${JSON.stringify(nextState)}\n\n`;
    for (const res of sseClients) {
      if (!res.writableEnded) {
        res.write(payload);
      }
    }
  }

  const unsubscribe = store.subscribe(broadcastState);

  const heartbeat = setInterval(() => {
    for (const res of sseClients) {
      if (!res.writableEnded) {
        res.write(': heartbeat\n\n');
      }
    }
  }, 20_000);
  heartbeat.unref?.();

  let serverUrl = '';

  const server = http.createServer((req, res) => {
    if (!isAllowedLoopbackHost(req.headers.host)) {
      res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Forbidden: loopback Host header required.' }));
      return;
    }

    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    const pathname = reqUrl.pathname;

    if (req.method === 'GET' && pathname === '/health') {
      const state = store.getState();
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store'
      });
      res.end(JSON.stringify({ ok: true, url: serverUrl, revision: state.revision }));
      return;
    }

    if (req.method === 'GET' && pathname === '/api/state') {
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store'
      });
      res.end(JSON.stringify(store.getState()));
      return;
    }

    if (req.method === 'GET' && pathname === '/api/components') {
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store'
      });
      res.end(JSON.stringify(catalogSpec));
      return;
    }

    if (req.method === 'GET' && pathname === '/events') {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-store',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no'
      });
      res.write(`event: state\ndata: ${JSON.stringify(store.getState())}\n\n`);
      sseClients.add(res);
      req.on('close', () => {
        sseClients.delete(res);
      });
      return;
    }

    if (req.method === 'GET' && (pathname === '/' || pathname === '/index.html')) {
      try {
        const { html } = readAppHtml(htmlPath);
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store',
          'Content-Security-Policy':
            "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data: blob:; connect-src 'self';"
        });
        res.end(html);
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(message);
      }
      return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'Not found' }));
  });

  return new Promise((resolvePromise, rejectPromise) => {
    server.once('error', (err) => {
      clearInterval(heartbeat);
      unsubscribe();
      rejectPromise(err);
    });

    server.listen(port, '127.0.0.1', () => {
      const addr = server.address();
      const boundPort = typeof addr === 'object' && addr ? addr.port : port;
      serverUrl = `http://127.0.0.1:${boundPort}`;
      resolvePromise({
        url: serverUrl,
        port: boundPort,
        host: '127.0.0.1',
        server,
        close: () =>
          new Promise((closeResolve) => {
            clearInterval(heartbeat);
            unsubscribe();
            for (const res of sseClients) {
              try {
                res.end();
              } catch {
                // ignore already closed socket
              }
            }
            sseClients.clear();
            server.close(() => closeResolve());
          })
      });
    });
  });
}
