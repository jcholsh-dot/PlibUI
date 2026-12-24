import { z } from 'zod';
import { SelectOptionSchema } from './select.js';

export const ComboboxPropsSchema = z
  .object({
    label: z.string().optional().describe('Optional visible label linked to the combobox input.'),
    placeholder: z
      .string()
      .optional()
      .describe('Placeholder text displayed inside the search input.'),
    value: z.string().optional().describe('Currently selected option value.'),
    options: z
      .array(SelectOptionSchema)
      .describe('List of selectable options filtered by the input query.'),
    emptyText: z
      .string()
      .optional()
      .describe('Message shown when no options match the current query.'),
    disabled: z.boolean().optional().describe('Disables interaction with the combobox when true.'),
    error: z
      .string()
      .optional()
      .describe('Optional validation error message setting aria-invalid="true".'),
    hint: z.string().optional().describe('Optional helper text linked via aria-describedby.'),
    name: z.string().optional().describe('Form field name submitted via the hidden input.')
  })
  .describe('Props schema for the Combobox primitive.');

export type ComboboxProps = z.infer<typeof ComboboxPropsSchema>;
