import { z } from 'zod';
export const EmptyStatePropsSchema = z.object({
    title: z.string(),
    description: z.string().optional()
});
