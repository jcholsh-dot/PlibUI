import {
  createLibrary,
  defineComponent,
  type ComponentRenderer,
  type DefinedComponent,
  type Library
} from '@openuidev/svelte-lang';
import type { ZodObject } from 'zod';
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

const RENDERER_MAP: Record<string, ComponentRenderer<Record<string, unknown>>> = {
  Stack: StackRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Grid: GridRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Card: CardRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  StatCard: StatCardRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Button: ButtonRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  DropdownMenu: DropdownMenuRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Badge: BadgeRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Pill: PillRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Alert: AlertRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Toast: ToastRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  EmptyState: EmptyStateRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Field: FieldRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Input: InputRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Textarea: TextareaRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Select: SelectRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Combobox: ComboboxRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  DatePicker: DatePickerRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Table: TableRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Stepper: StepperRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Tabs: TabsRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Modal: ModalRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Drawer: DrawerRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Popover: PopoverRenderer as unknown as ComponentRenderer<Record<string, unknown>>,
  Tooltip: TooltipRenderer as unknown as ComponentRenderer<Record<string, unknown>>
};

export interface CreatePlibUILibraryOptions {
  root?: string;
}

/**
 * Create an OpenUI Lang component library backed by all 24 PlibUI primitives.
 * Optional subpath export (`plibui/openui`); core `plibui` never imports `@openuidev/*`.
 */
export function createPlibUILibrary(options: CreatePlibUILibraryOptions = {}): Required<Library> {
  const components: DefinedComponent<ZodObject>[] = CATALOG_ENTRIES.map((entry) => {
    const renderer = RENDERER_MAP[entry.name];
    if (!renderer) {
      throw new Error(`Missing OpenUI renderer for catalog entry: ${entry.name}`);
    }
    return defineComponent({
      name: entry.name,
      props: entry.schema,
      description: entry.description,
      component: renderer as ComponentRenderer<Record<string, unknown>>
    });
  });

  return createLibrary({
    components,
    root: options.root ?? 'Stack'
  });
}

export { CATALOG_ENTRIES, OPENUI_EXCLUSIONS };
export * from './schemas.js';
