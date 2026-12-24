export interface PreviewVariant {
  id: string;
  label: string;
  openui: string;
  description?: string;
  pros?: string[];
  cons?: string[];
}

export interface WorkbenchState {
  title: string;
  variants: PreviewVariant[];
  activeVariantId: string;
  theme: 'light' | 'dark';
  preset: 'default' | 'soft-glass';
  viewport: '375px' | '1280px';
  mode: 'auto' | 'mcp-app' | 'browser';
  revision: number;
  updatedAt: string;
}

export const DEFAULT_TITLE = 'PlibUI Local Workbench';

export const DEFAULT_VARIANTS: PreviewVariant[] = [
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
];
