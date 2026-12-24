import { z } from 'zod';
export declare const ComboboxPropsSchema: z.ZodObject<{
    label: z.ZodOptional<z.ZodString>;
    placeholder: z.ZodOptional<z.ZodString>;
    value: z.ZodOptional<z.ZodString>;
    options: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    emptyText: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    error: z.ZodOptional<z.ZodString>;
    hint: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type ComboboxProps = z.infer<typeof ComboboxPropsSchema>;
