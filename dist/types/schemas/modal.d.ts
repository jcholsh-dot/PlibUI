import { z } from 'zod';
export declare const ModalSizeSchema: z.ZodEnum<{
    lg: "lg";
    md: "md";
    sm: "sm";
}>;
export type ModalSize = z.infer<typeof ModalSizeSchema>;
export declare const ModalPropsSchema: z.ZodObject<{
    open: z.ZodOptional<z.ZodBoolean>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    size: z.ZodOptional<z.ZodEnum<{
        lg: "lg";
        md: "md";
        sm: "sm";
    }>>;
    closeLabel: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type ModalProps = z.infer<typeof ModalPropsSchema>;
