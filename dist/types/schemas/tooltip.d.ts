import { z } from 'zod';
export declare const TooltipSideSchema: z.ZodEnum<{
    bottom: "bottom";
    left: "left";
    right: "right";
    top: "top";
}>;
export declare const TooltipPropsSchema: z.ZodObject<{
    content: z.ZodString;
    triggerLabel: z.ZodOptional<z.ZodString>;
    side: z.ZodOptional<z.ZodEnum<{
        bottom: "bottom";
        left: "left";
        right: "right";
        top: "top";
    }>>;
    delayDuration: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export type TooltipProps = z.infer<typeof TooltipPropsSchema>;
