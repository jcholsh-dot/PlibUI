import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

const __dirname = dirname(fileURLToPath(import.meta.url));
export const WORKBENCH_ROOT = resolve(__dirname, '..');
export const REPO_ROOT = resolve(WORKBENCH_ROOT, '..');

export const VariantInputSchema = z.object({
  id: z.string().min(1).max(64).optional(),
  label: z.string().min(1).max(80),
  openui: z.string().min(1).max(200_000),
  description: z.string().max(400).optional(),
  pros: z.array(z.string().max(200)).max(6).optional(),
  cons: z.array(z.string().max(200)).max(6).optional()
});

export const PreviewInputSchema = z.object({
  title: z.string().min(1).max(120).optional(),
  variants: z.array(VariantInputSchema).min(1).max(8).optional(),
  activeVariantId: z.string().min(1).max(64).optional(),
  theme: z.enum(['light', 'dark']).optional(),
  preset: z.enum(['default', 'soft-glass']).optional(),
  viewport: z.enum(['375px', '1280px']).optional(),
  mode: z.enum(['auto', 'mcp-app', 'browser']).optional(),
  snapshot: z.boolean().optional()
});

export const DEFAULT_SHOWCASE = {
  title: 'PlibUI Local Workbench',
  variants: [
    {
      id: 'variant-a',
      label: 'Option A: Summary Layout',
      description: 'Compact metric strip above a single overview card and status table.',
      pros: ['Fast scan on mobile and desktop', 'Minimal nesting depth'],
      cons: ['Fewer inline editing controls'],
      openui: [
        'root = Stack("column", 4, "stretch", "start", "main", [',
        '  Alert("info", "Synthetic preview", "Rendered locally via PlibUI + OpenUI Lang with zero external API calls.", false),',
        '  Grid(3, 2, 1, 4, [',
        '    StatCard("Active records", 128, "+12%", "up", "vs. previous period"),',
        '    StatCard("Pending review", 9, "-3", "down", "since yesterday"),',
        '    StatCard("Completion", "94%", "+2.1%", "up", "rolling 30 days")',
        '  ]),',
        '  Card("Operations overview", "Sample project-neutral workspace layout.", "default", "md", false, [',
        '    Stack("row", 2, "center", "between", "div", [',
        '      Stack("row", 2, "center", "start", "div", [',
        '        Badge("Healthy", "success", false, false, true),',
        '        Pill("v0.3.0", "primary", false, false)',
        '      ]),',
        '      Button("Primary action", "primary", "md", "button", null, false, false, false, false)',
        '    ])',
        '  ]),',
        '  Table("Recent entries", [{ key: "name", label: "Entry" }, { key: "owner", label: "Owner" }, { key: "status", label: "Status" }, { key: "count", label: "Items", align: "right" }], [',
        '    { name: "Alpha workflow", owner: "Alex Rivera", status: "Active", count: 24 },',
        '    { name: "Beta checklist", owner: "Samira Patel", status: "Review", count: 7 },',
        '    { name: "Gamma archive", owner: "Jordan Lee", status: "Paused", count: 15 }',
        '  ])',
        '])'
      ].join('\n')
    },
    {
      id: 'variant-b',
      label: 'Option B: Guided Workflow',
      description: 'Progress stepper, tabbed detail panels, and inline form controls.',
      pros: ['Guides multi-step input cleanly', 'Keeps secondary content tucked inside tabs'],
      cons: ['Takes more vertical space above the fold'],
      openui: [
        'root = Stack("column", 4, "stretch", "start", "main", [',
        '  Stepper([{ id: "setup", label: "Configure" }, { id: "review", label: "Review" }, { id: "publish", label: "Publish" }], 1, "horizontal"),',
        '  Card("Draft details", "Adjust fields using PlibUI pure Svelte 5 & Bits UI primitives.", "default", "md", false, [',
        '    Grid(2, 2, 1, 4, [',
        '      Input("Workspace title", "title", "text", "Quarterly Report", "Enter a title..."),',
        '      Select("Visibility", "Choose visibility", "team", [{ value: "private", label: "Private" }, { value: "team", label: "Team" }, { value: "public", label: "Public" }])',
        '    ])',
        '  ]),',
        '  Tabs("overview", [{ value: "overview", label: "Overview", content: "Key configuration summary appears here with accessible keyboard navigation." }, { value: "activity", label: "Activity", content: "Three synthetic updates recorded today." }], "Section views"),',
        '  EmptyState("No blockers detected", "Everything in this draft meets baseline accessibility checks.", [',
        '    Button("Continue to publish", "primary", "md", "button", null, false, false, false, false)',
        '  ]),',
        '  Toast([{ id: "ready", tone: "success", title: "Ready to preview", description: "Switch Light/Dark, preset, or viewport width from the toolbar." }], "Notifications")',
        '])'
      ].join('\n')
    }
  ]
};

function slugify(value, fallback) {
  const cleaned = String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return cleaned || fallback;
}

/**
 * Load the generated OpenUI catalog JSON from PlibUI dist/openui-spec.json.
 * @param {string} [specPath]
 */
export function loadCatalogSpec(specPath = resolve(REPO_ROOT, 'dist', 'openui-spec.json')) {
  if (!existsSync(specPath)) {
    throw new Error(`Missing OpenUI catalog spec at ${specPath}. Run "npm run build" in PlibUI first.`);
  }
  const raw = readFileSync(specPath, 'utf8');
  return JSON.parse(raw);
}

/**
 * Create a local in-memory workbench state store with subscriber notifications.
 */
export function createWorkbenchStore(initial = {}) {
  let state = {
    title: initial.title ?? DEFAULT_SHOWCASE.title,
    variants: initial.variants ?? DEFAULT_SHOWCASE.variants,
    activeVariantId: initial.activeVariantId ?? (initial.variants?.[0]?.id ?? DEFAULT_SHOWCASE.variants[0].id),
    theme: initial.theme ?? 'light',
    preset: initial.preset ?? 'default',
    viewport: initial.viewport ?? '1280px',
    mode: initial.mode ?? 'auto',
    revision: 1,
    updatedAt: new Date().toISOString()
  };

  /** @type {Set<(nextState: typeof state) => void>} */
  const listeners = new Set();

  function getState() {
    return structuredClone(state);
  }

  function update(rawInput = {}) {
    const input = PreviewInputSchema.parse(rawInput ?? {});
    const nextVariants = input.variants
      ? input.variants.map((v, index) => ({
          ...v,
          id: v.id ?? slugify(v.label, `variant-${index + 1}`)
        }))
      : state.variants;

    // Deduplicate variant ids if callers omit them and share similar labels
    const seen = new Set();
    const dedupedVariants = nextVariants.map((v, index) => {
      let id = v.id;
      if (seen.has(id)) {
        id = `${id}-${index + 1}`;
      }
      seen.add(id);
      return { ...v, id };
    });

    const requestedActive = input.activeVariantId;
    const validActive =
      requestedActive && dedupedVariants.some((v) => v.id === requestedActive)
        ? requestedActive
        : dedupedVariants[0].id;

    state = {
      title: input.title ?? (input.variants ? 'UI Preview' : state.title),
      variants: dedupedVariants,
      activeVariantId: validActive,
      theme: input.theme ?? state.theme,
      preset: input.preset ?? state.preset,
      viewport: input.viewport ?? state.viewport,
      mode: input.mode ?? state.mode,
      revision: state.revision + 1,
      updatedAt: new Date().toISOString()
    };

    const snapshot = getState();
    for (const listener of listeners) {
      listener(snapshot);
    }
    return snapshot;
  }

  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  return { getState, update, subscribe };
}

/**
 * Filter catalog entries concisely for list_components().
 */
export function filterCatalog(spec, { category, query, includeSchemas = false } = {}) {
  const cat = category?.trim().toLowerCase();
  const q = query?.trim().toLowerCase();

  const components = (spec.components ?? [])
    .filter((entry) => {
      if (cat && cat !== 'all' && entry.category.toLowerCase() !== cat) return false;
      if (q) {
        const hay = `${entry.name} ${entry.category} ${entry.foundation} ${entry.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .map((entry) => {
      const base = {
        name: entry.name,
        category: entry.category,
        foundation: entry.foundation,
        description: entry.description,
        hasChildren: Boolean(entry.hasChildren),
        example: entry.example,
        props: (entry.props ?? []).map((p) => ({
          name: p.name,
          type: p.type,
          required: Boolean(p.required),
          description: p.description
        }))
      };
      if (includeSchemas) {
        return { ...base, jsonSchema: entry.jsonSchema };
      }
      return base;
    });

  return {
    name: spec.name,
    version: spec.version,
    totalComponents: spec.componentCount ?? spec.components?.length ?? 0,
    matchedCount: components.length,
    categories: [...new Set((spec.components ?? []).map((c) => c.category))],
    components
  };
}
