import { z } from 'zod';
import { ToneSchema } from './common.js';

export const BadgePropsSchema = z.object({
  label: z.string(),
  tone: ToneSchema.optional(),
  pill: z.boolean().optional(),
  outline: z.boolean().optional(),
  dot: z.boolean().optional()
});

export type BadgeProps = z.infer<typeof BadgePropsSchema>;
