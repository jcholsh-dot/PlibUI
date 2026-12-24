import { z } from 'zod';

const IsoDateSchema = z.iso.date();

export const DatePickerPropsSchema = z
  .object({
    label: z.string().optional().describe('Visible label for the date picker field.'),
    value: IsoDateSchema.optional().describe('Selected ISO date string (YYYY-MM-DD).'),
    minValue: IsoDateSchema.optional().describe('Minimum selectable ISO date (YYYY-MM-DD).'),
    maxValue: IsoDateSchema.optional().describe('Maximum selectable ISO date (YYYY-MM-DD).'),
    disabled: z.boolean().optional().describe('Disables editing and opening the calendar.'),
    required: z.boolean().optional().describe('Marks the date field as required.'),
    hint: z.string().optional().describe('Optional helper text displayed beneath the field.'),
    error: z.string().optional().describe('Optional validation error message.'),
    name: z.string().optional().describe('Form input name for submitting the ISO date value.'),
    locale: z.string().optional().describe('BCP 47 locale tag used to format date segments.')
  })
  .describe('Props schema for the DatePicker primitive.');

export type DatePickerProps = z.infer<typeof DatePickerPropsSchema>;
