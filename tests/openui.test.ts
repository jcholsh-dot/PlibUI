import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/svelte';
import { Renderer, createParser, type OpenUIError } from '@openuidev/svelte-lang';
import { createPlibUILibrary, CATALOG_ENTRIES } from '../src/lib/openui/index.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

describe('PlibUI OpenUI optional adapter (D1, D7)', () => {
  it('registers all 24 exported components with valid JSON Schema and system prompt', () => {
    const library = createPlibUILibrary();
    expect(Object.keys(library.components)).toHaveLength(24);
    expect(CATALOG_ENTRIES).toHaveLength(24);

    const jsonSchema = library.toJSONSchema();
    expect(jsonSchema).toBeTruthy();

    const prompt = library.prompt();
    expect(prompt.length).toBeGreaterThan(1000);
    expect(prompt).toContain('StatCard');
    expect(prompt).toContain('DatePicker');
    expect(prompt).toContain('DropdownMenu');
  });

  it('parses and renders a rich dashboard OpenUI Lang document with zero errors and zero axe violations', async () => {
    const library = createPlibUILibrary({ root: 'Stack' });
    const errors: OpenUIError[] = [];

    const code = [
      'root = Stack("column", 4, "stretch", "start", "main", [',
      '  Alert("info", "Preview ready", "Rendered locally from OpenUI Lang.", false),',
      '  Grid(2, 2, 1, 4, [',
      '    StatCard("Active items", 42, "+8%", "up", "vs. last week"),',
      '    StatCard("Open tasks", 7, "-2", "down", "today")',
      '  ]),',
      '  Card("Workspace", "Core summary card", "default", "md", false, [',
      '    Stack("row", 2, "center", "start", "div", [',
      '      Badge("Synced", "success", false, false, true),',
      '      Pill("v0.2.0", "primary", false, false),',
      '      Button("Save changes", "primary", "md", "button", null, false, false, false, false)',
      '    ])',
      '  ]),',
      '  Table("Summary", [{ key: "name", label: "Name" }, { key: "count", label: "Count", align: "right" }], [{ name: "Records", count: 14 }]),',
      '  Stepper([{ id: "s1", label: "Draft" }, { id: "s2", label: "Review" }], 1, "horizontal"),',
      '  Tabs("overview", [{ value: "overview", label: "Overview", content: "Overview panel copy." }, { value: "logs", label: "Logs", content: "Recent logs." }], "Views"),',
      '  EmptyState("All caught up", "No pending items remain."),',
      '  Toast([{ id: "t1", tone: "success", title: "Ready", description: "Catalog synced." }], "Notifications")',
      '])'
    ].join('\n');

    const { container } = render(Renderer, {
      response: code,
      library,
      onError: (errs) => {
        errors.push(...errs.filter((e) => e.severity !== 'warning'));
      }
    });

    await waitFor(() => {
      expect(screen.getByText('Preview ready')).toBeInTheDocument();
      expect(screen.getByText('Rendered locally from OpenUI Lang.')).toBeInTheDocument();
      expect(screen.getByText('42')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Save changes' })).toBeInTheDocument();
      expect(screen.getByText('Records')).toBeInTheDocument();
      expect(screen.getByRole('tabpanel')).toHaveTextContent('Overview panel copy.');
      expect(screen.getByText('All caught up')).toBeInTheDocument();
      expect(screen.getByText('Catalog synced.')).toBeInTheDocument();
    });

    expect(errors).toEqual([]);
    await expectNoA11yViolations(container);
  });

  it('parses every catalog example without parser errors', () => {
    const library = createPlibUILibrary({ root: 'Stack' });
    const parser = createParser(library.toJSONSchema());

    for (const entry of CATALOG_ENTRIES) {
      const result = parser.parse(`root = ${entry.example}`);
      expect(result.root, `${entry.name} example failed to parse`).toBeTruthy();
      expect(result.meta.unresolved, `${entry.name} example had unresolved references`).toEqual([]);
    }
  });
});
