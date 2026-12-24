import { z } from 'zod';
export declare const BadgePropsSchema: z.ZodObject<{
    label: z.ZodString;
    tone: z.ZodOptional<z.ZodEnum<{
        danger: "danger";
        info: "info";
        neutral: "neutral";
        primary: "primary";
        success: "success";
        warning: "warning";
    }>>;
    pill: z.ZodOptional<z.ZodBoolean>;
    outline: z.ZodOptional<z.ZodBoolean>;
    dot: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type BadgeProps = z.infer<typeof BadgePropsSchema>;
