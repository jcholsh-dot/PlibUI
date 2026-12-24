import { z } from 'zod';
export declare const ToastItemSchema: z.ZodObject<{
    id: z.ZodString;
    tone: z.ZodOptional<z.ZodEnum<{
        danger: "danger";
        info: "info";
        success: "success";
        warning: "warning";
    }>>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    durationMs: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export declare const ToastPropsSchema: z.ZodObject<{
    toasts: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        tone: z.ZodOptional<z.ZodEnum<{
            danger: "danger";
            info: "info";
            success: "success";
            warning: "warning";
        }>>;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        durationMs: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    ariaLabel: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type ToastItem = z.infer<typeof ToastItemSchema>;
export type ToastProps = z.infer<typeof ToastPropsSchema>;
