# PlibUI Workbench (`workbench/`)

100%-local MCP server and single-file MCP App (`ui://plibui/workbench.html`) for previewing `PlibUI` Svelte 5 components rendered from OpenUI Lang (`@openuidev/svelte-lang` + `@openuidev/lang-core`).

## Guarantees

- **Zero external LLM API calls** — runs completely locally using the committed `dist/openui-spec.json` catalog and bundled single-file HTML UI.
- **Loopback only** — the optional live-update browser bridge binds strictly to `127.0.0.1` and enforces loopback `Host` header validation.
- **Manual theme switching** — light/dark mode uses `.dark` / `[data-theme="dark"]` toggles only.
- **Option A layout** — tabbed A/B full-width canvas, `375px` / `1280px` viewport switch, Light / Dark toggle, `default` / `soft-glass` theme preset switcher, live **Catalog** tab, and **Code** drawer with inline live editing.

## Tools

- `preview_ui({ title?, variants?, theme?, preset?, viewport?, mode?, snapshot? })`
  - All arguments are optional; calling with `{}` renders a built-in synthetic showcase.
  - Returns a native SEP-1865 MCP App (`aux_pane` + inline) AND the `127.0.0.1` HTTP+SSE live URL.
  - Setting `snapshot: true` attempts a local PNG capture via Playwright Chromium if installed.
- `list_components({ category?, query?, includeSchemas? })`
  - Lists the 24 `PlibUI` primitives, categories, foundations, prop signatures, and example OpenUI Lang expressions.
- `get_workbench_state()` *(app-only)*
  - Internal helper used by the MCP App iframe to retrieve state and catalog metadata.

## Build & Test

```bash
cd workbench
npm install
npm run build
npm test
```

The single-file app bundle is written to `workbench/dist/index.html` (gitignored, verified `< 10 MiB`).

## Setup: Google Antigravity

Copy `configs/antigravity/` to `~/.gemini/config/plugins/plibui-workbench/` and replace `/ABS/PATH/TO/PlibUI` with your local clone path (keep `PLIBUI_WORKBENCH_NO_OPEN: "1"` so previews stay inside the native MCP App side pane).

## Setup: Claude Code

Merge `configs/claude.mcp.json.example` into your project's `.mcp.json` and replace `/ABS/PATH/TO/PlibUI` with your local clone path.
