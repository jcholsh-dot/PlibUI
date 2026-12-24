import { z } from 'zod';
import { AlertToneSchema } from './common.js';

export const AlertPropsSchema = z.object({
  tone: AlertToneSchema.optional(),
  title: z.string().optional(),
  description: z.string(),
  dismissible: z.boolean().optional()
});

export type AlertProps = z.infer<typeof AlertPropsSchema>;
