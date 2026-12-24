import { z } from 'zod';
export declare const StatTrendSchema: z.ZodEnum<{
    down: "down";
    flat: "flat";
    up: "up";
}>;
export declare const StatCardPropsSchema: z.ZodObject<{
    label: z.ZodString;
    value: z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>;
    delta: z.ZodOptional<z.ZodString>;
    trend: z.ZodOptional<z.ZodEnum<{
        down: "down";
        flat: "flat";
        up: "up";
    }>>;
    hint: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type StatCardProps = z.infer<typeof StatCardPropsSchema>;
