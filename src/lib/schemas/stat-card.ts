import { z } from 'zod';

export const StatTrendSchema = z.enum(['up', 'down', 'flat']);

export const StatCardPropsSchema = z.object({
  label: z.string().describe('Short metric label displayed above the value.'),
  value: z.union([z.string(), z.number()]).describe('Primary formatted metric value.'),
  delta: z.string().optional().describe('Optional change indicator such as "+12%".'),
  trend: StatTrendSchema.optional().describe('Direction of the delta for semantic coloring.'),
  hint: z.string().optional().describe('Optional supporting context shown next to the delta.')
});
export type StatCardProps = z.infer<typeof StatCardPropsSchema>;
