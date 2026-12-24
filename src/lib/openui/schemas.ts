import { z } from 'zod';
import {
  AlertPropsSchema,
  BadgePropsSchema,
  ButtonPropsSchema,
  CardPropsSchema,
  ComboboxPropsSchema,
  DatePickerPropsSchema,
  DrawerPropsSchema,
  DropdownMenuPropsSchema,
  EmptyStatePropsSchema,
  FieldPropsSchema,
  GridPropsSchema,
  InputPropsSchema,
  ModalPropsSchema,
  PopoverPropsSchema,
  SelectPropsSchema,
  StackPropsSchema,
  StatCardPropsSchema,
  StepperPropsSchema,
  TablePropsSchema,
  TabsPropsSchema,
  TextareaPropsSchema,
  ToastPropsSchema,
  TooltipPropsSchema
} from '../schemas/index.js';

/** Permissive child array schema for OpenUI Lang composition nodes (optional subpath only). */
export const OpenUIChildrenSchema = z
  .array(z.any())
  .optional()
  .describe('Nested PlibUI components or text nodes');

export const OpenUIStackPropsSchema = StackPropsSchema.extend({
  children: OpenUIChildrenSchema
});

export const OpenUIGridPropsSchema = GridPropsSchema.extend({
  children: OpenUIChildrenSchema
});

export const OpenUICardPropsSchema = CardPropsSchema.extend({
  children: OpenUIChildrenSchema
});

export const OpenUIButtonPropsSchema = ButtonPropsSchema;

export const OpenUIBadgePropsSchema = BadgePropsSchema;

export const OpenUIPillPropsSchema = BadgePropsSchema.omit({ pill: true });

export const OpenUIStatCardPropsSchema = StatCardPropsSchema;

export const OpenUIFieldPropsSchema = FieldPropsSchema.extend({
  children: OpenUIChildrenSchema
});

export const OpenUIInputPropsSchema = InputPropsSchema;

export const OpenUITextareaPropsSchema = TextareaPropsSchema;

export const OpenUITablePropsSchema = TablePropsSchema;

export const OpenUIEmptyStatePropsSchema = EmptyStatePropsSchema.extend({
  children: OpenUIChildrenSchema
});

export const OpenUIAlertPropsSchema = AlertPropsSchema.extend({
  children: OpenUIChildrenSchema
});

export const OpenUIStepperPropsSchema = StepperPropsSchema;

export const OpenUIModalPropsSchema = ModalPropsSchema.extend({
  children: OpenUIChildrenSchema
});

export const OpenUIDrawerPropsSchema = DrawerPropsSchema.extend({
  children: OpenUIChildrenSchema
});

export const OpenUIPopoverPropsSchema = PopoverPropsSchema.extend({
  children: OpenUIChildrenSchema
});

export const OpenUISelectPropsSchema = SelectPropsSchema;

export const OpenUIComboboxPropsSchema = ComboboxPropsSchema;

export const OpenUIDropdownMenuPropsSchema = DropdownMenuPropsSchema;

export const OpenUITabsPropsSchema = TabsPropsSchema;

export const OpenUITooltipPropsSchema = TooltipPropsSchema.extend({
  children: OpenUIChildrenSchema
});

export const OpenUIDatePickerPropsSchema = DatePickerPropsSchema;

export const OpenUIToastPropsSchema = ToastPropsSchema;
