import { z } from 'zod';
export declare const DatePickerPropsSchema: z.ZodObject<{
    label: z.ZodOptional<z.ZodString>;
    value: z.ZodOptional<z.ZodISODate>;
    minValue: z.ZodOptional<z.ZodISODate>;
    maxValue: z.ZodOptional<z.ZodISODate>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    required: z.ZodOptional<z.ZodBoolean>;
    hint: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    locale: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type DatePickerProps = z.infer<typeof DatePickerPropsSchema>;
