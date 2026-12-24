import { z } from 'zod';

export const FieldPropsSchema = z
  .object({
    label: z.string().describe('Visible label associated with the form control.'),
    hint: z.string().optional().describe('Optional helper text displayed beneath the control.'),
    error: z
      .string()
      .optional()
      .describe('Optional validation error message announced with role="alert".'),
    required: z.boolean().optional().describe('Marks the field as required when true.'),
    forId: z
      .string()
      .optional()
      .describe('Explicit id linking the label to its associated form control.')
  })
  .describe('Props schema for the Field wrapper primitive.');

export const InputPropsSchema = z
  .object({
    label: z.string().optional().describe('Optional visible label for the input.'),
    type: z
      .enum(['text', 'email', 'password', 'number', 'search', 'tel', 'url', 'date', 'time'])
      .optional()
      .describe('HTML input type attribute.'),
    name: z.string().optional().describe('Form field name submitted with the input value.'),
    value: z.string().optional().describe('Current string value of the input.'),
    placeholder: z.string().optional().describe('Placeholder text shown when the input is empty.'),
    hint: z.string().optional().describe('Optional helper text linked via aria-describedby.'),
    error: z
      .string()
      .optional()
      .describe('Optional validation error message setting aria-invalid="true".'),
    required: z.boolean().optional().describe('Marks the input as required when true.'),
    disabled: z.boolean().optional().describe('Disables user interaction when true.'),
    readonly: z.boolean().optional().describe('Makes the input value read-only when true.')
  })
  .describe('Props schema for the Input primitive.');

export const TextareaPropsSchema = z
  .object({
    label: z.string().optional().describe('Optional visible label for the textarea.'),
    name: z.string().optional().describe('Form field name submitted with the textarea value.'),
    value: z.string().optional().describe('Current string value of the textarea.'),
    placeholder: z
      .string()
      .optional()
      .describe('Placeholder text shown when the textarea is empty.'),
    rows: z
      .number()
      .int()
      .positive()
      .optional()
      .describe('Number of visible text lines for the textarea.'),
    hint: z.string().optional().describe('Optional helper text linked via aria-describedby.'),
    error: z
      .string()
      .optional()
      .describe('Optional validation error message setting aria-invalid="true".'),
    required: z.boolean().optional().describe('Marks the textarea as required when true.'),
    disabled: z.boolean().optional().describe('Disables user interaction when true.'),
    readonly: z.boolean().optional().describe('Makes the textarea value read-only when true.')
  })
  .describe('Props schema for the Textarea primitive.');

export type FieldProps = z.infer<typeof FieldPropsSchema>;
export type InputProps = z.infer<typeof InputPropsSchema>;
export type TextareaProps = z.infer<typeof TextareaPropsSchema>;
