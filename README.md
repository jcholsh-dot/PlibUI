# PlibUI

Project-neutral, AA-accessible Svelte 5 component library styled via `--ui-*` CSS custom properties and a pre-compiled self-contained stylesheet (`dist/styles.css`).

## Highlights

- **Pure Svelte 5 core:** Runes + snippets, zero runtime dependency on OpenUI or Tailwind CSS.
- **No consumer Tailwind scanning:** Import `plibui/styles.css` directly in Tailwind v3, Tailwind v4, or plain CSS apps.
- **Manual theme switching:** `.dark` / `[data-theme="dark"]` / `[data-ui-theme="dark"]` only — no automatic dark-mode media queries.
- **Accessible by construction:** WCAG AA token contrast pairs, `>= 44px` touch targets below `1024px`, `...rest` attribute forwarding (`data-testid`, `aria-*`, `id`), keyboard/focus tests, and zero axe violations.
- **Built `dist/` committed:** Versioned GitHub tag installs (`github:jcholsh-dot/PlibUI#v0.x.y`) work instantly without running build scripts or installing devDependencies.
- **Optional OpenUI adapter (`v0.2.0`):** Import `createPlibUILibrary` from `plibui/openui` with optional peer deps `@openuidev/lang-core` and `@openuidev/svelte-lang`; auto-generated `plibui/catalog.md` and `plibui/openui-spec.json` ship inside `dist/`.
- **Local MCP Workbench (`v0.3.0`):** Standalone `workbench/` package exposing `preview_ui` and `list_components` over native SEP-1865 MCP App (`ui://plibui/workbench.html`) and a `127.0.0.1`-only HTTP+SSE live browser tab with optional Playwright PNG snapshots (zero external LLM API keys).

## Install

```bash
npm install github:jcholsh-dot/PlibUI#v0.3.0
```

Import the compiled stylesheet once in your app root:

```ts
import 'plibui/styles.css';
```

Override any `--ui-*` variable in your application stylesheet to apply your own brand palette.

## Wave-1 Primitives (`v0.1.0`)

- Layout & Surfaces (pure Svelte 5): `Stack`, `Grid`, `Card`, `StatCard`
- Actions & Indicators (pure Svelte 5): `Button`, `Badge`, `Pill`, `Alert`, `EmptyState`, `Toast`
- Forms, Data & Flow (pure Svelte 5): `Field`, `Input`, `Textarea`, `Table`, `Stepper`
- Interactive Overlays & Controls (`bits-ui`): `Modal`, `Drawer`, `Popover`, `Select`, `Combobox`, `DropdownMenu`, `Tabs`, `Tooltip`, `DatePicker`

## Scripts

- `npm run check:hygiene` — enforces project-neutral public-repo rules and zero `@openuidev/*` core imports
- `npm run check:contrast` — checks all 46 light & dark `--ui-*` token contrast pairs against WCAG AA
- `npm run check` — runs `svelte-check`
- `npm run lint` — runs ESLint
- `npm run test` — builds `dist/styles.css` and runs Vitest + axe (jsdom)
- `npm run test:browser` — runs Vitest + axe in headless Chromium via Playwright
- `npm run build` — packages library (`dist/src`, `dist/types`) and compiles `dist/styles.css`

## License

MIT
