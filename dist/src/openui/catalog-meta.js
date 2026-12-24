import { OpenUIAlertPropsSchema, OpenUIBadgePropsSchema, OpenUIButtonPropsSchema, OpenUICardPropsSchema, OpenUIComboboxPropsSchema, OpenUIDatePickerPropsSchema, OpenUIDrawerPropsSchema, OpenUIDropdownMenuPropsSchema, OpenUIEmptyStatePropsSchema, OpenUIFieldPropsSchema, OpenUIGridPropsSchema, OpenUIInputPropsSchema, OpenUIModalPropsSchema, OpenUIPillPropsSchema, OpenUIPopoverPropsSchema, OpenUISelectPropsSchema, OpenUIStackPropsSchema, OpenUIStatCardPropsSchema, OpenUIStepperPropsSchema, OpenUITablePropsSchema, OpenUITabsPropsSchema, OpenUITextareaPropsSchema, OpenUIToastPropsSchema, OpenUITooltipPropsSchema } from './schemas.js';
export const CATALOG_ENTRIES = [
    {
        name: 'Stack',
        category: 'Layout',
        foundation: 'pure-svelte',
        description: 'Flexbox vertical or horizontal stack with tokenised gap and alignment.',
        hasChildren: true,
        schema: OpenUIStackPropsSchema,
        example: 'Stack("column", 4, "stretch", "start", "div", [Card("Item A"), Card("Item B")])'
    },
    {
        name: 'Grid',
        category: 'Layout',
        foundation: 'pure-svelte',
        description: 'Responsive CSS grid collapsing cleanly to mobileCols below 640px.',
        hasChildren: true,
        schema: OpenUIGridPropsSchema,
        example: 'Grid(3, 2, 1, 4, [StatCard("Users", 128), StatCard("Active", 94), StatCard("Pending", 12)])'
    },
    {
        name: 'Card',
        category: 'Surfaces',
        foundation: 'pure-svelte',
        description: 'Bordered surface container with optional heading, description, and variants.',
        hasChildren: true,
        schema: OpenUICardPropsSchema,
        example: 'Card("Overview", "Summary metrics for the current period.", "default", "md", false, [StatCard("Revenue", "$12,400")])'
    },
    {
        name: 'StatCard',
        category: 'Surfaces',
        foundation: 'pure-svelte',
        description: 'Tabular-numeral KPI metric card with optional delta trend and hint.',
        hasChildren: false,
        schema: OpenUIStatCardPropsSchema,
        example: 'StatCard("Conversion", "4.8%", "+0.6%", "up", "vs. last 30 days")'
    },
    {
        name: 'Button',
        category: 'Actions',
        foundation: 'pure-svelte',
        description: 'Accessible button or anchor action with >=44px mobile touch target.',
        hasChildren: false,
        schema: OpenUIButtonPropsSchema,
        example: 'Button("Save changes", "primary", "md", "button", null, false, false, false, false)'
    },
    {
        name: 'DropdownMenu',
        category: 'Actions',
        foundation: 'bits-ui',
        description: 'Keyboard-navigable action menu built on Bits UI DropdownMenu.',
        hasChildren: false,
        schema: OpenUIDropdownMenuPropsSchema,
        example: 'DropdownMenu("Actions", [{ id: "edit", label: "Edit" }, { id: "sep", label: "", separator: true }, { id: "delete", label: "Delete", danger: true }])'
    },
    {
        name: 'Badge',
        category: 'Indicators',
        foundation: 'pure-svelte',
        description: 'Compact semantic status indicator supporting tones, outline, pill, and dot.',
        hasChildren: false,
        schema: OpenUIBadgePropsSchema,
        example: 'Badge("Active", "success", false, false, true)'
    },
    {
        name: 'Pill',
        category: 'Indicators',
        foundation: 'pure-svelte',
        description: 'Rounded pill variant of Badge for tags and filter summaries.',
        hasChildren: false,
        schema: OpenUIPillPropsSchema,
        example: 'Pill("New", "primary", false, false)'
    },
    {
        name: 'Alert',
        category: 'Indicators',
        foundation: 'pure-svelte',
        description: 'Inline status/alert banner using live roles (status or alert).',
        hasChildren: true,
        schema: OpenUIAlertPropsSchema,
        example: 'Alert("info", "Heads up", "Review draft details before publishing.", true)'
    },
    {
        name: 'Toast',
        category: 'Indicators',
        foundation: 'pure-svelte',
        description: 'Controlled live-region toast notification viewport.',
        hasChildren: false,
        schema: OpenUIToastPropsSchema,
        example: 'Toast([{ id: "t1", tone: "success", title: "Saved", description: "Your changes are live." }])'
    },
    {
        name: 'EmptyState',
        category: 'Indicators',
        foundation: 'pure-svelte',
        description: 'Dashed empty-collection placeholder stating what happened and next action.',
        hasChildren: true,
        schema: OpenUIEmptyStatePropsSchema,
        example: 'EmptyState("No records yet", "Create your first entry to get started.", [Button("Create entry")])'
    },
    {
        name: 'Field',
        category: 'Forms',
        foundation: 'pure-svelte',
        description: 'Accessible form label, hint, and error wrapper for custom inputs.',
        hasChildren: true,
        schema: OpenUIFieldPropsSchema,
        example: 'Field("Display name", "Shown on public profiles.", null, true)'
    },
    {
        name: 'Input',
        category: 'Forms',
        foundation: 'pure-svelte',
        description: 'Single-line form input with built-in Field label/hint/error wiring.',
        hasChildren: false,
        schema: OpenUIInputPropsSchema,
        example: 'Input("Email address", "email", "email", "", "name@example.com")'
    },
    {
        name: 'Textarea',
        category: 'Forms',
        foundation: 'pure-svelte',
        description: 'Multi-line text input with built-in Field label/hint/error wiring.',
        hasChildren: false,
        schema: OpenUITextareaPropsSchema,
        example: 'Textarea("Notes", "notes", "", "Add optional context...", 4)'
    },
    {
        name: 'Select',
        category: 'Forms',
        foundation: 'bits-ui',
        description: 'Single-select dropdown listbox built on Bits UI Select.',
        hasChildren: false,
        schema: OpenUISelectPropsSchema,
        example: 'Select("Plan", "Choose a plan", "pro", [{ value: "free", label: "Free" }, { value: "pro", label: "Pro" }])'
    },
    {
        name: 'Combobox',
        category: 'Forms',
        foundation: 'bits-ui',
        description: 'Searchable autocomplete combobox built on Bits UI Combobox.',
        hasChildren: false,
        schema: OpenUIComboboxPropsSchema,
        example: 'Combobox("Category", "Search categories...", "", [{ value: "ops", label: "Operations" }, { value: "dev", label: "Engineering" }])'
    },
    {
        name: 'DatePicker',
        category: 'Forms',
        foundation: 'bits-ui',
        description: 'ISO YYYY-MM-DD segmented date input + calendar popover on Bits UI.',
        hasChildren: false,
        schema: OpenUIDatePickerPropsSchema,
        example: 'DatePicker("Start date", "2026-05-15")'
    },
    {
        name: 'Table',
        category: 'Data',
        foundation: 'pure-svelte',
        description: 'Responsive tabular view with caption, scoped headers, and empty row.',
        hasChildren: false,
        schema: OpenUITablePropsSchema,
        example: 'Table("Monthly summary", [{ key: "item", label: "Item" }, { key: "amount", label: "Amount", align: "right" }], [{ item: "Hosting", amount: "$48" }])'
    },
    {
        name: 'Stepper',
        category: 'Navigation',
        foundation: 'pure-svelte',
        description: 'Accessible progress stepper supporting horizontal and vertical layouts.',
        hasChildren: false,
        schema: OpenUIStepperPropsSchema,
        example: 'Stepper([{ id: "1", label: "Details" }, { id: "2", label: "Review" }, { id: "3", label: "Confirm" }], 1, "horizontal")'
    },
    {
        name: 'Tabs',
        category: 'Navigation',
        foundation: 'bits-ui',
        description: 'Keyboard-navigable tabbed panel switcher built on Bits UI Tabs.',
        hasChildren: false,
        schema: OpenUITabsPropsSchema,
        example: 'Tabs("overview", [{ value: "overview", label: "Overview", content: "Key details." }, { value: "history", label: "History", content: "Recent activity." }])'
    },
    {
        name: 'Modal',
        category: 'Overlays',
        foundation: 'bits-ui',
        description: 'Focus-trapped modal dialog built on Bits UI Dialog.',
        hasChildren: true,
        schema: OpenUIModalPropsSchema,
        example: 'Modal(true, "Confirm update", "Review before saving.", "md", "Close dialog", [Button("Confirm")])'
    },
    {
        name: 'Drawer',
        category: 'Overlays',
        foundation: 'bits-ui',
        description: 'Edge-docked focus-trapped drawer sheet built on Bits UI Dialog.',
        hasChildren: true,
        schema: OpenUIDrawerPropsSchema,
        example: 'Drawer(true, "Filters", "Refine results.", "right", "Close drawer", [Input("Search")])'
    },
    {
        name: 'Popover',
        category: 'Overlays',
        foundation: 'bits-ui',
        description: 'Floating anchored popover content built on Bits UI Popover.',
        hasChildren: true,
        schema: OpenUIPopoverPropsSchema,
        example: 'Popover(false, "More info", "bottom", "center", [Badge("Synced", "success")])'
    },
    {
        name: 'Tooltip',
        category: 'Overlays',
        foundation: 'bits-ui',
        description: 'Keyboard- and hover-accessible hint tooltip with role="tooltip".',
        hasChildren: true,
        schema: OpenUITooltipPropsSchema,
        example: 'Tooltip("Exports rows as CSV.", "Export hint", "top", 200)'
    }
];
