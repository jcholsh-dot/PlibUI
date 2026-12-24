import { z } from 'zod';
export declare const CardVariantSchema: z.ZodEnum<{
    container: "container";
    default: "default";
    flat: "flat";
    inset: "inset";
}>;
export declare const CardPaddingSchema: z.ZodEnum<{
    lg: "lg";
    md: "md";
    none: "none";
    sm: "sm";
}>;
export declare const CardPropsSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    variant: z.ZodOptional<z.ZodEnum<{
        container: "container";
        default: "default";
        flat: "flat";
        inset: "inset";
    }>>;
    padding: z.ZodOptional<z.ZodEnum<{
        lg: "lg";
        md: "md";
        none: "none";
        sm: "sm";
    }>>;
    interactive: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type CardProps = z.infer<typeof CardPropsSchema>;
