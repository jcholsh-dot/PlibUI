import { createLibrary, defineComponent } from '@openuidev/svelte-lang';
import { CATALOG_ENTRIES } from './catalog-meta.js';
import { OPENUI_EXCLUSIONS } from './exclusions.js';
import StackRenderer from './renderers/StackRenderer.svelte';
import GridRenderer from './renderers/GridRenderer.svelte';
import CardRenderer from './renderers/CardRenderer.svelte';
import StatCardRenderer from './renderers/StatCardRenderer.svelte';
import ButtonRenderer from './renderers/ButtonRenderer.svelte';
import DropdownMenuRenderer from './renderers/DropdownMenuRenderer.svelte';
import BadgeRenderer from './renderers/BadgeRenderer.svelte';
import PillRenderer from './renderers/PillRenderer.svelte';
import AlertRenderer from './renderers/AlertRenderer.svelte';
import ToastRenderer from './renderers/ToastRenderer.svelte';
import EmptyStateRenderer from './renderers/EmptyStateRenderer.svelte';
import FieldRenderer from './renderers/FieldRenderer.svelte';
import InputRenderer from './renderers/InputRenderer.svelte';
import TextareaRenderer from './renderers/TextareaRenderer.svelte';
import SelectRenderer from './renderers/SelectRenderer.svelte';
import ComboboxRenderer from './renderers/ComboboxRenderer.svelte';
import DatePickerRenderer from './renderers/DatePickerRenderer.svelte';
import TableRenderer from './renderers/TableRenderer.svelte';
import StepperRenderer from './renderers/StepperRenderer.svelte';
import TabsRenderer from './renderers/TabsRenderer.svelte';
import ModalRenderer from './renderers/ModalRenderer.svelte';
import DrawerRenderer from './renderers/DrawerRenderer.svelte';
import PopoverRenderer from './renderers/PopoverRenderer.svelte';
import TooltipRenderer from './renderers/TooltipRenderer.svelte';
const RENDERER_MAP = {
    Stack: StackRenderer,
    Grid: GridRenderer,
    Card: CardRenderer,
    StatCard: StatCardRenderer,
    Button: ButtonRenderer,
    DropdownMenu: DropdownMenuRenderer,
    Badge: BadgeRenderer,
    Pill: PillRenderer,
    Alert: AlertRenderer,
    Toast: ToastRenderer,
    EmptyState: EmptyStateRenderer,
    Field: FieldRenderer,
    Input: InputRenderer,
    Textarea: TextareaRenderer,
    Select: SelectRenderer,
    Combobox: ComboboxRenderer,
    DatePicker: DatePickerRenderer,
    Table: TableRenderer,
    Stepper: StepperRenderer,
    Tabs: TabsRenderer,
    Modal: ModalRenderer,
    Drawer: DrawerRenderer,
    Popover: PopoverRenderer,
    Tooltip: TooltipRenderer
};
/**
 * Create an OpenUI Lang component library backed by all 24 PlibUI primitives.
 * Optional subpath export (`plibui/openui`); core `plibui` never imports `@openuidev/*`.
 */
export function createPlibUILibrary(options = {}) {
    const components = CATALOG_ENTRIES.map((entry) => {
        const renderer = RENDERER_MAP[entry.name];
        if (!renderer) {
            throw new Error(`Missing OpenUI renderer for catalog entry: ${entry.name}`);
        }
        return defineComponent({
            name: entry.name,
            props: entry.schema,
            description: entry.description,
            component: renderer
        });
    });
    return createLibrary({
        components,
        root: options.root ?? 'Stack'
    });
}
export { CATALOG_ENTRIES, OPENUI_EXCLUSIONS };
export * from './schemas.js';
