<script lang="ts">
  import { onMount } from 'svelte';
  import { Renderer, type OpenUIError } from '@openuidev/svelte-lang';
  import {
    App as McpApp,
    applyDocumentTheme,
    applyHostStyleVariables
  } from '@modelcontextprotocol/ext-apps';
  import { createPlibUILibrary } from 'plibui/openui/index.js';
  import catalogSpec from '../../dist/openui-spec.json';
  import {
    DEFAULT_TITLE,
    DEFAULT_VARIANTS,
    type PreviewVariant,
    type WorkbenchState
  } from './sample-preview';

  type TopTab = 'preview' | 'catalog' | 'code';
  type ConnectionMode = 'connecting' | 'mcp-app' | 'live' | 'offline';

  interface SpecProp {
    name: string;
    type: string;
    required?: boolean;
    description?: string;
  }

  interface SpecComponent {
    name: string;
    category: string;
    foundation: string;
    description: string;
    hasChildren: boolean;
    example: string;
    props: SpecProp[];
  }

  const library = createPlibUILibrary({ root: 'Stack' });
  const components: SpecComponent[] = (catalogSpec.components ?? []) as SpecComponent[];
  const categories = ['All', ...new Set(components.map((c) => c.category))];

  let title = $state(DEFAULT_TITLE);
  let variants = $state<PreviewVariant[]>(DEFAULT_VARIANTS);
  let activeVariantId = $state(DEFAULT_VARIANTS[0].id);
  let theme = $state<'light' | 'dark'>('light');
  let preset = $state<'default' | 'soft-glass'>('default');
  let viewport = $state<'375px' | '1280px'>('1280px');
  let topTab = $state<TopTab>('preview');
  let connectionMode = $state<ConnectionMode>('connecting');
  let isSnapshotMode = $state(false);
  let ready = $state(false);

  let codeDraft = $state(DEFAULT_VARIANTS[0].openui);
  let copyMessage = $state('');
  let renderErrors = $state<OpenUIError[]>([]);

  let catalogQuery = $state('');
  let catalogCategory = $state('All');

  let mcpAppRef = $state<McpApp | null>(null);
  let canUpdateModelContext = $state(false);
  let choiceFeedback = $state('');

  const activeVariant = $derived(
    variants.find((v) => v.id === activeVariantId) ?? variants[0] ?? DEFAULT_VARIANTS[0]
  );

  const filteredComponents = $derived(
    components.filter((entry) => {
      if (catalogCategory !== 'All' && entry.category !== catalogCategory) return false;
      const q = catalogQuery.trim().toLowerCase();
      if (!q) return true;
      return `${entry.name} ${entry.category} ${entry.foundation} ${entry.description}`
        .toLowerCase()
        .includes(q);
    })
  );

  const statusLabel = $derived(
    connectionMode === 'mcp-app'
      ? 'MCP App'
      : connectionMode === 'live'
        ? 'Live SSE'
        : connectionMode === 'offline'
          ? 'Local'
          : 'Connecting'
  );

  function applyIncomingState(next: Partial<WorkbenchState>, fromUrlParams = false) {
    if (next.title) title = next.title;
    if (Array.isArray(next.variants) && next.variants.length > 0) {
      variants = next.variants;
      const targetId =
        next.activeVariantId && next.variants.some((v) => v.id === next.activeVariantId)
          ? next.activeVariantId
          : next.variants[0].id;
      activeVariantId = targetId;
      const found = next.variants.find((v) => v.id === targetId) ?? next.variants[0];
      codeDraft = found.openui;
      renderErrors = [];
    } else if (next.activeVariantId && variants.some((v) => v.id === next.activeVariantId)) {
      activeVariantId = next.activeVariantId;
      const found = variants.find((v) => v.id === activeVariantId);
      if (found) codeDraft = found.openui;
    }
    if (!fromUrlParams) {
      if (next.theme === 'light' || next.theme === 'dark') theme = next.theme;
      if (next.preset === 'default' || next.preset === 'soft-glass') preset = next.preset;
      if (next.viewport === '375px' || next.viewport === '1280px') viewport = next.viewport;
    }
  }

  function applyRootTheme(mode: 'light' | 'dark') {
    const root = document.documentElement;
    root.dataset.theme = mode;
    root.classList.toggle('dark', mode === 'dark');
  }

  $effect(() => {
    applyRootTheme(theme);
  });

  function selectVariant(id: string) {
    activeVariantId = id;
    const found = variants.find((v) => v.id === id);
    if (found) {
      codeDraft = found.openui;
      renderErrors = [];
    }
  }

  function applyCodeDraft() {
    variants = variants.map((v) => (v.id === activeVariant.id ? { ...v, openui: codeDraft } : v));
    renderErrors = [];
    topTab = 'preview';
  }

  function tryCatalogExample(entry: SpecComponent) {
    const previewId = `catalog-${entry.name.toLowerCase()}`;
    const snippet = `root = Stack("column", 4, "stretch", "start", "main", [\n  ${entry.example}\n])`;
    const nextVariant: PreviewVariant = {
      id: previewId,
      label: `${entry.name} example`,
      description: entry.description,
      openui: snippet
    };
    const existing = variants.findIndex((v) => v.id === previewId);
    if (existing >= 0) {
      variants = variants.map((v) => (v.id === previewId ? nextVariant : v));
    } else {
      variants = [...variants, nextVariant];
    }
    activeVariantId = previewId;
    codeDraft = snippet;
    renderErrors = [];
    topTab = 'preview';
  }

  async function copyText(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      copyMessage = `${label} copied`;
      setTimeout(() => {
        if (copyMessage === `${label} copied`) copyMessage = '';
      }, 2000);
    } catch {
      copyMessage = 'Clipboard unavailable';
    }
  }

  async function attachChoiceToChat() {
    if (!mcpAppRef || !canUpdateModelContext) return;
    try {
      await mcpAppRef.updateModelContext({
        content: [
          {
            type: 'text',
            text: `Selected UI variant "${activeVariant.label}" (${viewport}, ${theme}, preset=${preset}) from "${title}".`
          }
        ]
      });
      choiceFeedback = 'Choice attached to your next message';
      setTimeout(() => {
        choiceFeedback = '';
      }, 3000);
    } catch {
      choiceFeedback = 'Could not attach context on this surface';
    }
  }

  function handleRenderError(errs: OpenUIError[]) {
    renderErrors = errs.filter((e) => e.severity !== 'warning');
  }

  function extractStateFromToolResult(result: { structuredContent?: Record<string, unknown> }) {
    const structured = result?.structuredContent;
    if (structured && typeof structured === 'object') {
      applyIncomingState(structured as Partial<WorkbenchState>);
    }
  }

  async function initMcpBridge(): Promise<boolean> {
    if (typeof window === 'undefined' || window.parent === window) {
      return false;
    }

    const app = new McpApp({ name: 'PlibUI Workbench', version: '0.3.0' }, {});
    mcpAppRef = app;

    app.ontoolinput = ({ arguments: args }) => {
      if (args && typeof args === 'object') {
        applyIncomingState(args as Partial<WorkbenchState>);
      }
    };

    app.ontoolresult = (result) => {
      extractStateFromToolResult(result as { structuredContent?: Record<string, unknown> });
      ready = true;
    };

    app.onhostcontextchanged = (ctx) => {
      if (ctx.theme === 'light' || ctx.theme === 'dark') {
        applyDocumentTheme(ctx.theme);
        theme = ctx.theme;
      }
      if (ctx.styles?.variables) {
        applyHostStyleVariables(ctx.styles.variables);
      }
    };

    try {
      await Promise.race([
        app.connect(),
        new Promise((_, reject) => setTimeout(() => reject(new Error('MCP handshake timeout')), 1500))
      ]);
      const ctx = app.getHostContext();
      if (ctx?.theme === 'light' || ctx?.theme === 'dark') {
        applyDocumentTheme(ctx.theme);
        theme = ctx.theme;
      }
      if (ctx?.styles?.variables) {
        applyHostStyleVariables(ctx.styles.variables);
      }
      const caps = app.getHostCapabilities();
      canUpdateModelContext = Boolean(caps?.updateModelContext);
      connectionMode = 'mcp-app';

      // Fetch latest state for entrypoint launches ({}) or >1 MiB results.
      if (caps?.serverTools) {
        try {
          const stateResult = await app.callServerTool({
            name: 'get_workbench_state',
            arguments: {}
          });
          if (stateResult?.structuredContent) {
            extractStateFromToolResult(
              stateResult as { structuredContent?: Record<string, unknown> }
            );
          }
        } catch {
          // Fallback to default showcase already mounted.
        }
      }
      ready = true;
      return true;
    } catch {
      mcpAppRef = null;
      return false;
    }
  }

  function initHttpSseBridge(): () => void {
    const params = new URLSearchParams(window.location.search);
    const paramMode = params.get('mode');
    const paramVariant = params.get('variant');
    const paramTheme = params.get('theme');
    const paramPreset = params.get('preset');
    const paramViewport = params.get('viewport');

    if (paramMode === 'snapshot') isSnapshotMode = true;
    if (paramTheme === 'light' || paramTheme === 'dark') theme = paramTheme;
    if (paramPreset === 'default' || paramPreset === 'soft-glass') preset = paramPreset;
    if (paramViewport === '375px' || paramViewport === '1280px') viewport = paramViewport;

    const hasUrlOverrides = Boolean(paramTheme || paramPreset || paramViewport);

    fetch('/api/state')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          applyIncomingState(
            {
              ...data,
              activeVariantId: paramVariant || data.activeVariantId
            },
            hasUrlOverrides
          );
          connectionMode = 'live';
        } else {
          connectionMode = 'offline';
        }
        ready = true;
      })
      .catch(() => {
        connectionMode = 'offline';
        ready = true;
      });

    if (typeof EventSource === 'undefined' || paramMode === 'snapshot') {
      return () => {};
    }

    const es = new EventSource('/events');
    es.addEventListener('state', (evt) => {
      try {
        const next = JSON.parse((evt as MessageEvent).data) as Partial<WorkbenchState>;
        applyIncomingState(next, false);
        connectionMode = 'live';
        ready = true;
      } catch {
        // Ignore malformed event payload
      }
    });
    es.onerror = () => {
      if (connectionMode === 'live') {
        connectionMode = 'connecting';
      }
    };

    return () => es.close();
  }

  onMount(() => {
    let cleanup = () => {};
    initMcpBridge().then((connected) => {
      if (!connected) {
        cleanup = initHttpSseBridge();
      }
    });
    return () => cleanup();
  });
</script>

<div
  class={['wb-shell', { 'is-snapshot': isSnapshotMode, dark: theme === 'dark' }]}
  data-theme={theme}
  data-workbench-ready={ready ? 'true' : 'false'}
>
  <header class="wb-topbar ui-chrome">
    <div class="wb-title-group">
      <h1 class="wb-title">{title}</h1>
      <span class="wb-status-pill" aria-live="polite">
        <span
          class={['wb-status-dot', { 'is-reconnecting': connectionMode === 'connecting' }]}
          aria-hidden="true"
        ></span>
        {statusLabel}
      </span>
    </div>

    <div class="wb-controls">
      <div class="wb-seg" role="tablist" aria-label="Workbench view">
        <button
          type="button"
          class="wb-seg-btn"
          role="tab"
          aria-selected={topTab === 'preview'}
          onclick={() => (topTab = 'preview')}
        >
          Preview
        </button>
        <button
          type="button"
          class="wb-seg-btn"
          role="tab"
          aria-selected={topTab === 'catalog'}
          onclick={() => (topTab = 'catalog')}
        >
          Catalog ({components.length})
        </button>
        <button
          type="button"
          class="wb-seg-btn"
          role="tab"
          aria-selected={topTab === 'code'}
          onclick={() => (topTab = 'code')}
        >
          Code
        </button>
      </div>

      <div class="wb-seg" role="group" aria-label="Preview viewport">
        <button
          type="button"
          class="wb-seg-btn"
          aria-pressed={viewport === '375px'}
          onclick={() => (viewport = '375px')}
        >
          375px
        </button>
        <button
          type="button"
          class="wb-seg-btn"
          aria-pressed={viewport === '1280px'}
          onclick={() => (viewport = '1280px')}
        >
          1280px
        </button>
      </div>

      <div class="wb-seg" role="group" aria-label="Theme preset">
        <button
          type="button"
          class="wb-seg-btn"
          aria-pressed={preset === 'default'}
          onclick={() => (preset = 'default')}
        >
          Default
        </button>
        <button
          type="button"
          class="wb-seg-btn"
          aria-pressed={preset === 'soft-glass'}
          onclick={() => (preset = 'soft-glass')}
        >
          Soft Glass
        </button>
      </div>

      <button
        type="button"
        class="wb-btn"
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        onclick={() => (theme = theme === 'dark' ? 'light' : 'dark')}
      >
        {theme === 'dark' ? 'Light' : 'Dark'}
      </button>
    </div>
  </header>

  <main class="wb-main">
    {#if topTab === 'preview'}
      <div class="wb-variant-bar">
        <div class="wb-variant-tabs" role="tablist" aria-label="Preview variants">
          {#each variants as variant (variant.id)}
            <button
              type="button"
              class="wb-variant-tab"
              role="tab"
              aria-selected={activeVariant.id === variant.id}
              onclick={() => selectVariant(variant.id)}
            >
              {variant.label}
            </button>
          {/each}
        </div>

        {#if canUpdateModelContext}
          <div class="wb-controls">
            <button type="button" class="wb-btn wb-btn-primary" onclick={attachChoiceToChat}>
              Choose {activeVariant.label}
            </button>
            {#if choiceFeedback}
              <span class="wb-status-pill" role="status">{choiceFeedback}</span>
            {/if}
          </div>
        {/if}
      </div>

      {#if activeVariant.description || activeVariant.pros?.length || activeVariant.cons?.length}
        <section class="wb-variant-meta" aria-label="Variant notes">
          {#if activeVariant.description}
            <p class="wb-variant-desc">{activeVariant.description}</p>
          {/if}
          {#if activeVariant.pros?.length || activeVariant.cons?.length}
            <ul class="wb-note-list">
              {#each activeVariant.pros ?? [] as pro (pro)}
                <li class="wb-note-pro">+ {pro}</li>
              {/each}
              {#each activeVariant.cons ?? [] as con (con)}
                <li class="wb-note-con">− {con}</li>
              {/each}
            </ul>
          {/if}
        </section>
      {/if}

      {#if renderErrors.length > 0}
        <div class="wb-alert" role="alert">
          <strong>OpenUI render issue:</strong>
          {#each renderErrors as err, idx (idx)}
            <div>{err.message ?? JSON.stringify(err)}</div>
          {/each}
        </div>
      {/if}

      <div class="wb-stage-wrap">
        <div
          class={['wb-stage', { 'is-mobile': viewport === '375px', dark: theme === 'dark' }]}
          data-theme={theme}
          data-ui-preset={preset}
          data-testid="workbench-stage"
        >
          {#key `${activeVariant.id}:${activeVariant.openui}`}
            <Renderer response={activeVariant.openui} {library} onError={handleRenderError} />
          {/key}
        </div>
      </div>
    {:else if topTab === 'catalog'}
      <section class="wb-catalog-filters" aria-label="Filter components">
        <label class="wb-sr-only" for="wb-catalog-search">Search PlibUI components</label>
        <input
          id="wb-catalog-search"
          class="wb-search"
          type="search"
          placeholder="Search 24 PlibUI components..."
          bind:value={catalogQuery}
        />
        <div class="wb-seg" role="group" aria-label="Component categories">
          {#each categories as cat (cat)}
            <button
              type="button"
              class="wb-seg-btn"
              aria-pressed={catalogCategory === cat}
              onclick={() => (catalogCategory = cat)}
            >
              {cat}
            </button>
          {/each}
        </div>
      </section>

      <div class="wb-catalog-grid">
        {#each filteredComponents as entry (entry.name)}
          <article class="wb-comp-card">
            <div class="wb-comp-head">
              <div>
                <h2 class="wb-comp-name">{entry.name}</h2>
                <p class="wb-comp-desc">{entry.description}</p>
              </div>
              <button type="button" class="wb-btn" onclick={() => tryCatalogExample(entry)}>
                Try in Preview
              </button>
            </div>

            <div class="wb-chip-row">
              <span class="wb-chip wb-chip-primary">{entry.category}</span>
              <span class="wb-chip">{entry.foundation}</span>
              {#if entry.hasChildren}
                <span class="wb-chip">children</span>
              {/if}
            </div>

            {#if entry.props.length > 0}
              <div class="wb-props-list" aria-label="{entry.name} props">
                {#each entry.props.slice(0, 6) as prop (prop.name)}
                  <div class="wb-prop-row">
                    <span class="wb-prop-name">{prop.name}{prop.required ? '*' : ''}</span>
                    <span class="wb-prop-type">{prop.type}</span>
                  </div>
                {/each}
                {#if entry.props.length > 6}
                  <div class="wb-prop-row">+{entry.props.length - 6} more props</div>
                {/if}
              </div>
            {/if}

            <pre class="wb-pre"><code>{entry.example}</code></pre>
          </article>
        {/each}
      </div>
    {:else}
      <section class="wb-code-panel" aria-label="OpenUI Lang source">
        <div class="wb-code-header">
          <h2 class="wb-code-title">OpenUI Lang — {activeVariant.label}</h2>
          <div class="wb-controls">
            {#if copyMessage}
              <span class="wb-status-pill" role="status">{copyMessage}</span>
            {/if}
            <button type="button" class="wb-btn" onclick={() => copyText(codeDraft, 'OpenUI code')}>
              Copy Code
            </button>
            <button type="button" class="wb-btn wb-btn-primary" onclick={applyCodeDraft}>
              Apply to Preview
            </button>
          </div>
        </div>
        <label class="wb-sr-only" for="wb-openui-editor">OpenUI Lang editor</label>
        <textarea id="wb-openui-editor" class="wb-code-editor" bind:value={codeDraft}></textarea>
      </section>
    {/if}
  </main>
</div>
