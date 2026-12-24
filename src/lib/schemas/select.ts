import { z } from 'zod';

export const SelectOptionSchema = z
  .object({
    value: z.string().describe('Unique option value submitted or bound when selected.'),
    label: z.string().describe('Human-readable label displayed for the option.'),
    disabled: z.boolean().optional().describe('Disables selection of this option when true.')
  })
  .describe('Option item schema shared by Select and Combobox primitives.');

export const SelectPropsSchema = z
  .object({
    label: z.string().optional().describe('Optional visible label linked to the select trigger.'),
    placeholder: z
      .string()
      .optional()
      .describe('Placeholder text displayed when no option is selected.'),
    value: z.string().optional().describe('Currently selected option value.'),
    options: z
      .array(SelectOptionSchema)
      .describe('List of selectable options rendered in the listbox.'),
    disabled: z.boolean().optional().describe('Disables interaction with the select when true.'),
    required: z.boolean().optional().describe('Marks the select as required when true.'),
    name: z.string().optional().describe('Form field name submitted via the hidden input.'),
    error: z
      .string()
      .optional()
      .describe('Optional validation error message setting aria-invalid="true".'),
    hint: z.string().optional().describe('Optional helper text linked via aria-describedby.')
  })
  .describe('Props schema for the Select primitive.');

export type SelectOption = z.infer<typeof SelectOptionSchema>;
export type SelectProps = z.infer<typeof SelectPropsSchema>;
