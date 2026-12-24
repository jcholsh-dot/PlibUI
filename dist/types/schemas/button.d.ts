import { z } from 'zod';
export declare const ButtonVariantSchema: z.ZodEnum<{
    danger: "danger";
    ghost: "ghost";
    primary: "primary";
    secondary: "secondary";
    soft: "soft";
}>;
export declare const ButtonTypeSchema: z.ZodEnum<{
    button: "button";
    reset: "reset";
    submit: "submit";
}>;
export declare const ButtonPropsSchema: z.ZodObject<{
    label: z.ZodOptional<z.ZodString>;
    variant: z.ZodOptional<z.ZodEnum<{
        danger: "danger";
        ghost: "ghost";
        primary: "primary";
        secondary: "secondary";
        soft: "soft";
    }>>;
    size: z.ZodOptional<z.ZodEnum<{
        lg: "lg";
        md: "md";
        sm: "sm";
    }>>;
    type: z.ZodOptional<z.ZodEnum<{
        button: "button";
        reset: "reset";
        submit: "submit";
    }>>;
    href: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    loading: z.ZodOptional<z.ZodBoolean>;
    pill: z.ZodOptional<z.ZodBoolean>;
    fullWidth: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type ButtonProps = z.infer<typeof ButtonPropsSchema>;
