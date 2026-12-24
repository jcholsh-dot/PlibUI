import { z } from 'zod';
export declare const EmptyStatePropsSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type EmptyStateProps = z.infer<typeof EmptyStatePropsSchema>;
