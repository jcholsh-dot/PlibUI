import { z } from 'zod';
export declare const DropdownMenuItemSchema: z.ZodObject<{
    id: z.ZodString;
    label: z.ZodString;
    disabled: z.ZodOptional<z.ZodBoolean>;
    danger: z.ZodOptional<z.ZodBoolean>;
    separator: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const DropdownMenuPropsSchema: z.ZodObject<{
    triggerLabel: z.ZodString;
    items: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        disabled: z.ZodOptional<z.ZodBoolean>;
        danger: z.ZodOptional<z.ZodBoolean>;
        separator: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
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
export type DropdownMenuItem = z.infer<typeof DropdownMenuItemSchema>;
export type DropdownMenuProps = z.infer<typeof DropdownMenuPropsSchema>;
