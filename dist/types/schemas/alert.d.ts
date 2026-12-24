import { z } from 'zod';
export declare const AlertPropsSchema: z.ZodObject<{
    tone: z.ZodOptional<z.ZodEnum<{
        danger: "danger";
        info: "info";
        success: "success";
        warning: "warning";
    }>>;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodString;
    dismissible: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type AlertProps = z.infer<typeof AlertPropsSchema>;
