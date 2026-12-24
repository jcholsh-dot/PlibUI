import { z } from 'zod';

export const TooltipSideSchema = z.enum(['top', 'right', 'bottom', 'left']);

export const TooltipPropsSchema = z
  .object({
    content: z.string().min(1).describe('Text displayed inside the tooltip popup.'),
    triggerLabel: z.string().optional().describe('Fallback label rendered inside the trigger.'),
    side: TooltipSideSchema.optional().describe('Preferred side relative to the trigger.'),
    delayDuration: z
      .number()
      .int()
      .nonnegative()
      .optional()
      .describe('Delay in milliseconds before opening the tooltip.')
  })
  .describe('Props schema for the Tooltip primitive.');

export type TooltipProps = z.infer<typeof TooltipPropsSchema>;
