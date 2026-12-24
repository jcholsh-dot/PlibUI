# PlibUI Component Catalog (v0.2.0)

Auto-generated from Zod schemas via `scripts/generate-catalog.mjs`. Do not edit by hand.

Total components: **24** · Exclusions: **0**

| Component | Category | Foundation | Description |
|---|---|---|---|
| `Stack` | Layout | pure-svelte | Flexbox vertical or horizontal stack with tokenised gap and alignment. |
| `Grid` | Layout | pure-svelte | Responsive CSS grid collapsing cleanly to mobileCols below 640px. |
| `Card` | Surfaces | pure-svelte | Bordered surface container with optional heading, description, and variants. |
| `StatCard` | Surfaces | pure-svelte | Tabular-numeral KPI metric card with optional delta trend and hint. |
| `Button` | Actions | pure-svelte | Accessible button or anchor action with >=44px mobile touch target. |
| `DropdownMenu` | Actions | bits-ui | Keyboard-navigable action menu built on Bits UI DropdownMenu. |
| `Badge` | Indicators | pure-svelte | Compact semantic status indicator supporting tones, outline, pill, and dot. |
| `Pill` | Indicators | pure-svelte | Rounded pill variant of Badge for tags and filter summaries. |
| `Alert` | Indicators | pure-svelte | Inline status/alert banner using live roles (status or alert). |
| `Toast` | Indicators | pure-svelte | Controlled live-region toast notification viewport. |
| `EmptyState` | Indicators | pure-svelte | Dashed empty-collection placeholder stating what happened and next action. |
| `Field` | Forms | pure-svelte | Accessible form label, hint, and error wrapper for custom inputs. |
| `Input` | Forms | pure-svelte | Single-line form input with built-in Field label/hint/error wiring. |
| `Textarea` | Forms | pure-svelte | Multi-line text input with built-in Field label/hint/error wiring. |
| `Select` | Forms | bits-ui | Single-select dropdown listbox built on Bits UI Select. |
| `Combobox` | Forms | bits-ui | Searchable autocomplete combobox built on Bits UI Combobox. |
| `DatePicker` | Forms | bits-ui | ISO YYYY-MM-DD segmented date input + calendar popover on Bits UI. |
| `Table` | Data | pure-svelte | Responsive tabular view with caption, scoped headers, and empty row. |
| `Stepper` | Navigation | pure-svelte | Accessible progress stepper supporting horizontal and vertical layouts. |
| `Tabs` | Navigation | bits-ui | Keyboard-navigable tabbed panel switcher built on Bits UI Tabs. |
| `Modal` | Overlays | bits-ui | Focus-trapped modal dialog built on Bits UI Dialog. |
| `Drawer` | Overlays | bits-ui | Edge-docked focus-trapped drawer sheet built on Bits UI Dialog. |
| `Popover` | Overlays | bits-ui | Floating anchored popover content built on Bits UI Popover. |
| `Tooltip` | Overlays | bits-ui | Keyboard- and hover-accessible hint tooltip with role="tooltip". |

## Stack

Flexbox vertical or horizontal stack with tokenised gap and alignment.

- **Category:** Layout · **Foundation:** `pure-svelte` · **Children:** yes

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `direction` | `"column" \| "row" \| "row-nowrap"` | no | Flex layout direction and wrapping mode. |
| `gap` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8` | no | Spacing scale step between child items. |
| `align` | `"start" \| "center" \| "end" \| "stretch"` | no | Cross-axis alignment of child items. |
| `justify` | `"start" \| "center" \| "end" \| "between"` | no | Main-axis distribution of child items. |
| `as` | `"div" \| "section" \| "article" \| "nav" \| "header" \| "footer" \| "main"` | no | Semantic HTML element tag to render. |
| `children` | `any[]` | no | Nested PlibUI components or text nodes |

```text
Stack("column", 4, "stretch", "start", "div", [Card("Item A"), Card("Item B")])
```

## Grid

Responsive CSS grid collapsing cleanly to mobileCols below 640px.

- **Category:** Layout · **Foundation:** `pure-svelte` · **Children:** yes

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `cols` | `integer` | no | Number of columns at desktop width (1024px and up). |
| `tabletCols` | `integer` | no | Number of columns at tablet width (640px to 1023px). Defaults to cols. |
| `mobileCols` | `integer` | no | Number of columns below 640px width. |
| `gap` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8` | no | Spacing scale step between grid items. |
| `children` | `any[]` | no | Nested PlibUI components or text nodes |

```text
Grid(3, 2, 1, 4, [StatCard("Users", 128), StatCard("Active", 94), StatCard("Pending", 12)])
```

## Card

Bordered surface container with optional heading, description, and variants.

- **Category:** Surfaces · **Foundation:** `pure-svelte` · **Children:** yes

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `title` | `string` | no | Heading text displayed in the card header. |
| `description` | `string` | no | Supporting subtitle displayed beneath the title. |
| `variant` | `"default" \| "container" \| "inset" \| "flat"` | no | Visual surface style of the card. |
| `padding` | `"none" \| "sm" \| "md" \| "lg"` | no | Internal padding size override. |
| `interactive` | `boolean` | no | Enables hover elevation feedback for interactive cards. |
| `children` | `any[]` | no | Nested PlibUI components or text nodes |

```text
Card("Overview", "Summary metrics for the current period.", "default", "md", false, [StatCard("Revenue", "$12,400")])
```

## StatCard

Tabular-numeral KPI metric card with optional delta trend and hint.

- **Category:** Surfaces · **Foundation:** `pure-svelte` · **Children:** no

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `label` | `string` | yes | Short metric label displayed above the value. |
| `value` | `any` | yes | Primary formatted metric value. |
| `delta` | `string` | no | Optional change indicator such as "+12%". |
| `trend` | `"up" \| "down" \| "flat"` | no | Direction of the delta for semantic coloring. |
| `hint` | `string` | no | Optional supporting context shown next to the delta. |

```text
StatCard("Conversion", "4.8%", "+0.6%", "up", "vs. last 30 days")
```

## Button

Accessible button or anchor action with >=44px mobile touch target.

- **Category:** Actions · **Foundation:** `pure-svelte` · **Children:** no

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `label` | `string` | no |  |
| `variant` | `"primary" \| "secondary" \| "soft" \| "ghost" \| "danger"` | no |  |
| `size` | `"sm" \| "md" \| "lg"` | no |  |
| `type` | `"button" \| "submit" \| "reset"` | no |  |
| `href` | `string` | no |  |
| `disabled` | `boolean` | no |  |
| `loading` | `boolean` | no |  |
| `pill` | `boolean` | no |  |
| `fullWidth` | `boolean` | no |  |

```text
Button("Save changes", "primary", "md", "button", null, false, false, false, false)
```

## DropdownMenu

Keyboard-navigable action menu built on Bits UI DropdownMenu.

- **Category:** Actions · **Foundation:** `bits-ui` · **Children:** no

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `triggerLabel` | `string` | yes | Visible text label for the default menu trigger button. |
| `items` | `object[]` | yes | Ordered list of menu items and separators displayed when open. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | no | Preferred side relative to the trigger where the menu opens. |
| `align` | `"start" \| "center" \| "end"` | no | Alignment of the menu along the trigger edge. |

```text
DropdownMenu("Actions", [{ id: "edit", label: "Edit" }, { id: "sep", label: "", separator: true }, { id: "delete", label: "Delete", danger: true }])
```

## Badge

Compact semantic status indicator supporting tones, outline, pill, and dot.

- **Category:** Indicators · **Foundation:** `pure-svelte` · **Children:** no

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `label` | `string` | yes |  |
| `tone` | `"neutral" \| "primary" \| "success" \| "warning" \| "danger" \| "info"` | no |  |
| `pill` | `boolean` | no |  |
| `outline` | `boolean` | no |  |
| `dot` | `boolean` | no |  |

```text
Badge("Active", "success", false, false, true)
```

## Pill

Rounded pill variant of Badge for tags and filter summaries.

- **Category:** Indicators · **Foundation:** `pure-svelte` · **Children:** no

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `label` | `string` | yes |  |
| `tone` | `"neutral" \| "primary" \| "success" \| "warning" \| "danger" \| "info"` | no |  |
| `outline` | `boolean` | no |  |
| `dot` | `boolean` | no |  |

```text
Pill("New", "primary", false, false)
```

## Alert

Inline status/alert banner using live roles (status or alert).

- **Category:** Indicators · **Foundation:** `pure-svelte` · **Children:** yes

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `tone` | `"info" \| "success" \| "warning" \| "danger"` | no |  |
| `title` | `string` | no |  |
| `description` | `string` | yes |  |
| `dismissible` | `boolean` | no |  |
| `children` | `any[]` | no | Nested PlibUI components or text nodes |

```text
Alert("info", "Heads up", "Review draft details before publishing.", true)
```

## Toast

Controlled live-region toast notification viewport.

- **Category:** Indicators · **Foundation:** `pure-svelte` · **Children:** no

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `toasts` | `object[]` | yes | Active toast notifications to display. |
| `ariaLabel` | `string` | no | Accessible region label for the toast viewport. |

```text
Toast([{ id: "t1", tone: "success", title: "Saved", description: "Your changes are live." }])
```

## EmptyState

Dashed empty-collection placeholder stating what happened and next action.

- **Category:** Indicators · **Foundation:** `pure-svelte` · **Children:** yes

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `title` | `string` | yes |  |
| `description` | `string` | no |  |
| `children` | `any[]` | no | Nested PlibUI components or text nodes |

```text
EmptyState("No records yet", "Create your first entry to get started.", [Button("Create entry")])
```

## Field

Accessible form label, hint, and error wrapper for custom inputs.

- **Category:** Forms · **Foundation:** `pure-svelte` · **Children:** yes

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `label` | `string` | yes | Visible label associated with the form control. |
| `hint` | `string` | no | Optional helper text displayed beneath the control. |
| `error` | `string` | no | Optional validation error message announced with role="alert". |
| `required` | `boolean` | no | Marks the field as required when true. |
| `forId` | `string` | no | Explicit id linking the label to its associated form control. |
| `children` | `any[]` | no | Nested PlibUI components or text nodes |

```text
Field("Display name", "Shown on public profiles.", null, true)
```

## Input

Single-line form input with built-in Field label/hint/error wiring.

- **Category:** Forms · **Foundation:** `pure-svelte` · **Children:** no

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `label` | `string` | no | Optional visible label for the input. |
| `type` | `"text" \| "email" \| "password" \| "number" \| "search" \| "tel" \| "url" \| "date" \| "time"` | no | HTML input type attribute. |
| `name` | `string` | no | Form field name submitted with the input value. |
| `value` | `string` | no | Current string value of the input. |
| `placeholder` | `string` | no | Placeholder text shown when the input is empty. |
| `hint` | `string` | no | Optional helper text linked via aria-describedby. |
| `error` | `string` | no | Optional validation error message setting aria-invalid="true". |
| `required` | `boolean` | no | Marks the input as required when true. |
| `disabled` | `boolean` | no | Disables user interaction when true. |
| `readonly` | `boolean` | no | Makes the input value read-only when true. |

```text
Input("Email address", "email", "email", "", "name@example.com")
```

## Textarea

Multi-line text input with built-in Field label/hint/error wiring.

- **Category:** Forms · **Foundation:** `pure-svelte` · **Children:** no

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `label` | `string` | no | Optional visible label for the textarea. |
| `name` | `string` | no | Form field name submitted with the textarea value. |
| `value` | `string` | no | Current string value of the textarea. |
| `placeholder` | `string` | no | Placeholder text shown when the textarea is empty. |
| `rows` | `integer` | no | Number of visible text lines for the textarea. |
| `hint` | `string` | no | Optional helper text linked via aria-describedby. |
| `error` | `string` | no | Optional validation error message setting aria-invalid="true". |
| `required` | `boolean` | no | Marks the textarea as required when true. |
| `disabled` | `boolean` | no | Disables user interaction when true. |
| `readonly` | `boolean` | no | Makes the textarea value read-only when true. |

```text
Textarea("Notes", "notes", "", "Add optional context...", 4)
```

## Select

Single-select dropdown listbox built on Bits UI Select.

- **Category:** Forms · **Foundation:** `bits-ui` · **Children:** no

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `label` | `string` | no | Optional visible label linked to the select trigger. |
| `placeholder` | `string` | no | Placeholder text displayed when no option is selected. |
| `value` | `string` | no | Currently selected option value. |
| `options` | `object[]` | yes | List of selectable options rendered in the listbox. |
| `disabled` | `boolean` | no | Disables interaction with the select when true. |
| `required` | `boolean` | no | Marks the select as required when true. |
| `name` | `string` | no | Form field name submitted via the hidden input. |
| `error` | `string` | no | Optional validation error message setting aria-invalid="true". |
| `hint` | `string` | no | Optional helper text linked via aria-describedby. |

```text
Select("Plan", "Choose a plan", "pro", [{ value: "free", label: "Free" }, { value: "pro", label: "Pro" }])
```

## Combobox

Searchable autocomplete combobox built on Bits UI Combobox.

- **Category:** Forms · **Foundation:** `bits-ui` · **Children:** no

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `label` | `string` | no | Optional visible label linked to the combobox input. |
| `placeholder` | `string` | no | Placeholder text displayed inside the search input. |
| `value` | `string` | no | Currently selected option value. |
| `options` | `object[]` | yes | List of selectable options filtered by the input query. |
| `emptyText` | `string` | no | Message shown when no options match the current query. |
| `disabled` | `boolean` | no | Disables interaction with the combobox when true. |
| `error` | `string` | no | Optional validation error message setting aria-invalid="true". |
| `hint` | `string` | no | Optional helper text linked via aria-describedby. |
| `name` | `string` | no | Form field name submitted via the hidden input. |

```text
Combobox("Category", "Search categories...", "", [{ value: "ops", label: "Operations" }, { value: "dev", label: "Engineering" }])
```

## DatePicker

ISO YYYY-MM-DD segmented date input + calendar popover on Bits UI.

- **Category:** Forms · **Foundation:** `bits-ui` · **Children:** no

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `label` | `string` | no | Visible label for the date picker field. |
| `value` | `string` | no | Selected ISO date string (YYYY-MM-DD). |
| `minValue` | `string` | no | Minimum selectable ISO date (YYYY-MM-DD). |
| `maxValue` | `string` | no | Maximum selectable ISO date (YYYY-MM-DD). |
| `disabled` | `boolean` | no | Disables editing and opening the calendar. |
| `required` | `boolean` | no | Marks the date field as required. |
| `hint` | `string` | no | Optional helper text displayed beneath the field. |
| `error` | `string` | no | Optional validation error message. |
| `name` | `string` | no | Form input name for submitting the ISO date value. |
| `locale` | `string` | no | BCP 47 locale tag used to format date segments. |

```text
DatePicker("Start date", "2026-05-15")
```

## Table

Responsive tabular view with caption, scoped headers, and empty row.

- **Category:** Data · **Foundation:** `pure-svelte` · **Children:** no

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `caption` | `string` | no | Optional accessible caption rendered above the table. |
| `columns` | `object[]` | yes | Ordered list of column definitions. |
| `rows` | `object[]` | yes | Row records keyed by column key with primitive cell values. |
| `striped` | `boolean` | no | Applies alternating row striping when true. |
| `compact` | `boolean` | no | Reduces cell padding for denser tables when true. |
| `emptyText` | `string` | no | Message shown inside the empty row when there are no records. |

```text
Table("Monthly summary", [{ key: "item", label: "Item" }, { key: "amount", label: "Amount", align: "right" }], [{ item: "Hosting", amount: "$48" }])
```

## Stepper

Accessible progress stepper supporting horizontal and vertical layouts.

- **Category:** Navigation · **Foundation:** `pure-svelte` · **Children:** no

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `steps` | `object[]` | yes | Ordered sequence of steps in the flow. |
| `activeStep` | `integer` | no | Zero-based index of the active step used when step.status is omitted. |
| `orientation` | `"horizontal" \| "vertical"` | no | Layout axis for arranging the step list. |
| `ariaLabel` | `string` | no | Accessible landmark label for the stepper nav. |

```text
Stepper([{ id: "1", label: "Details" }, { id: "2", label: "Review" }, { id: "3", label: "Confirm" }], 1, "horizontal")
```

## Tabs

Keyboard-navigable tabbed panel switcher built on Bits UI Tabs.

- **Category:** Navigation · **Foundation:** `bits-ui` · **Children:** no

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `value` | `string` | no | Currently active tab value. |
| `tabs` | `object[]` | yes | Ordered list of tabs to display. |
| `ariaLabel` | `string` | no | Accessible label for the tab list. |

```text
Tabs("overview", [{ value: "overview", label: "Overview", content: "Key details." }, { value: "history", label: "History", content: "Recent activity." }])
```

## Modal

Focus-trapped modal dialog built on Bits UI Dialog.

- **Category:** Overlays · **Foundation:** `bits-ui` · **Children:** yes

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `open` | `boolean` | no | Whether the modal dialog is currently open. |
| `title` | `string` | yes | Accessible heading displayed at the top of the modal dialog. |
| `description` | `string` | no | Optional supporting copy displayed beneath the modal title. |
| `size` | `"sm" \| "md" \| "lg"` | no | Dialog width preset (sm, md, or lg). |
| `closeLabel` | `string` | no | Accessible label for the modal dismiss button. |
| `children` | `any[]` | no | Nested PlibUI components or text nodes |

```text
Modal(true, "Confirm update", "Review before saving.", "md", "Close dialog", [Button("Confirm")])
```

## Drawer

Edge-docked focus-trapped drawer sheet built on Bits UI Dialog.

- **Category:** Overlays · **Foundation:** `bits-ui` · **Children:** yes

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `open` | `boolean` | no | Whether the drawer dialog is currently open. |
| `title` | `string` | yes | Accessible heading displayed at the top of the drawer. |
| `description` | `string` | no | Optional supporting copy displayed beneath the drawer title. |
| `side` | `"right" \| "left" \| "bottom"` | no | Viewport edge from which the drawer enters. |
| `closeLabel` | `string` | no | Accessible label for the drawer dismiss button. |
| `children` | `any[]` | no | Nested PlibUI components or text nodes |

```text
Drawer(true, "Filters", "Refine results.", "right", "Close drawer", [Input("Search")])
```

## Popover

Floating anchored popover content built on Bits UI Popover.

- **Category:** Overlays · **Foundation:** `bits-ui` · **Children:** yes

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `open` | `boolean` | no | Whether the popover panel is currently open. |
| `triggerLabel` | `string` | no | Text label for the default button that toggles the popover. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | no | Preferred placement side relative to the trigger. |
| `align` | `"start" \| "center" \| "end"` | no | Alignment along the placement axis. |
| `children` | `any[]` | no | Nested PlibUI components or text nodes |

```text
Popover(false, "More info", "bottom", "center", [Badge("Synced", "success")])
```

## Tooltip

Keyboard- and hover-accessible hint tooltip with role="tooltip".

- **Category:** Overlays · **Foundation:** `bits-ui` · **Children:** yes

| Prop (positional order) | Type | Required | Description |
|---|---|---|---|
| `content` | `string` | yes | Text displayed inside the tooltip popup. |
| `triggerLabel` | `string` | no | Fallback label rendered inside the trigger. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | no | Preferred side relative to the trigger. |
| `delayDuration` | `integer` | no | Delay in milliseconds before opening the tooltip. |
| `children` | `any[]` | no | Nested PlibUI components or text nodes |

```text
Tooltip("Exports rows as CSV.", "Export hint", "top", 200)
```
