import { z } from 'zod';
export declare const PopoverSideSchema: z.ZodEnum<{
    bottom: "bottom";
    left: "left";
    right: "right";
    top: "top";
}>;
export type PopoverSide = z.infer<typeof PopoverSideSchema>;
export declare const PopoverAlignSchema: z.ZodEnum<{
    center: "center";
    end: "end";
    start: "start";
}>;
export type PopoverAlign = z.infer<typeof PopoverAlignSchema>;
export declare const PopoverPropsSchema: z.ZodObject<{
    open: z.ZodOptional<z.ZodBoolean>;
    triggerLabel: z.ZodOptional<z.ZodString>;
    side: z.ZodOptional<z.ZodEnum<{
        bottom: "bottom";
        left: "left";
        right: "right";
        top: "top";
    }>>;
    align: z.ZodOptional<z.ZodEnum<{
        center: "center";
        end: "end";
        start: "start";
    }>>;
}, z.core.$strip>;
export type PopoverProps = z.infer<typeof PopoverPropsSchema>;
