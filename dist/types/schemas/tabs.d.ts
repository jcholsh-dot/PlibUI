import { z } from 'zod';
export declare const TabItemSchema: z.ZodObject<{
    value: z.ZodString;
    label: z.ZodString;
    content: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const TabsPropsSchema: z.ZodObject<{
    value: z.ZodOptional<z.ZodString>;
    tabs: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        content: z.ZodOptional<z.ZodString>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    ariaLabel: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type TabItem = z.infer<typeof TabItemSchema>;
export type TabsProps = z.infer<typeof TabsPropsSchema>;
