import { z } from 'zod';
export declare const SelectOptionSchema: z.ZodObject<{
    value: z.ZodString;
    label: z.ZodString;
    disabled: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const SelectPropsSchema: z.ZodObject<{
    label: z.ZodOptional<z.ZodString>;
    placeholder: z.ZodOptional<z.ZodString>;
    value: z.ZodOptional<z.ZodString>;
    options: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    required: z.ZodOptional<z.ZodBoolean>;
    name: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodString>;
    hint: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type SelectOption = z.infer<typeof SelectOptionSchema>;
export type SelectProps = z.infer<typeof SelectPropsSchema>;
