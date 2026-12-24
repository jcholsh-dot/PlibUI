import { z } from 'zod';
export declare const DrawerSideSchema: z.ZodEnum<{
    bottom: "bottom";
    left: "left";
    right: "right";
}>;
export type DrawerSide = z.infer<typeof DrawerSideSchema>;
export declare const DrawerPropsSchema: z.ZodObject<{
    open: z.ZodOptional<z.ZodBoolean>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    side: z.ZodOptional<z.ZodEnum<{
        bottom: "bottom";
        left: "left";
        right: "right";
    }>>;
    closeLabel: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type DrawerProps = z.infer<typeof DrawerPropsSchema>;
