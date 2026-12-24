import { z } from 'zod';
import { AlertToneSchema } from './common.js';

export const ToastItemSchema = z
  .object({
    id: z.string().min(1).describe('Unique identifier for the toast notification.'),
    tone: AlertToneSchema.optional().describe('Semantic tone of the notification.'),
    title: z.string().min(1).describe('Concise heading for the toast notification.'),
    description: z.string().optional().describe('Optional supporting detail text.'),
    durationMs: z
      .number()
      .int()
      .positive()
      .optional()
      .describe('Optional display duration hint in milliseconds.')
  })
  .describe('Single toast item rendered by the Toast viewport.');

export const ToastPropsSchema = z
  .object({
    toasts: z.array(ToastItemSchema).describe('Active toast notifications to display.'),
    ariaLabel: z.string().optional().describe('Accessible region label for the toast viewport.')
  })
  .describe('Props schema for the Toast viewport primitive.');

export type ToastItem = z.infer<typeof ToastItemSchema>;
export type ToastProps = z.infer<typeof ToastPropsSchema>;
