import { z } from 'zod';
export declare const FieldPropsSchema: z.ZodObject<{
    label: z.ZodString;
    hint: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodString>;
    required: z.ZodOptional<z.ZodBoolean>;
    forId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const InputPropsSchema: z.ZodObject<{
    label: z.ZodOptional<z.ZodString>;
    type: z.ZodOptional<z.ZodEnum<{
        date: "date";
        email: "email";
        number: "number";
        password: "password";
        search: "search";
        tel: "tel";
        text: "text";
        time: "time";
        url: "url";
    }>>;
    name: z.ZodOptional<z.ZodString>;
    value: z.ZodOptional<z.ZodString>;
    placeholder: z.ZodOptional<z.ZodString>;
    hint: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodString>;
    required: z.ZodOptional<z.ZodBoolean>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    readonly: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const TextareaPropsSchema: z.ZodObject<{
    label: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    value: z.ZodOptional<z.ZodString>;
    placeholder: z.ZodOptional<z.ZodString>;
    rows: z.ZodOptional<z.ZodNumber>;
    hint: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodString>;
    required: z.ZodOptional<z.ZodBoolean>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    readonly: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type FieldProps = z.infer<typeof FieldPropsSchema>;
export type InputProps = z.infer<typeof InputPropsSchema>;
export type TextareaProps = z.infer<typeof TextareaPropsSchema>;
