import { z } from 'zod';

export const PopoverSideSchema = z.enum(['top', 'right', 'bottom', 'left']);
export type PopoverSide = z.infer<typeof PopoverSideSchema>;

export const PopoverAlignSchema = z.enum(['start', 'center', 'end']);
export type PopoverAlign = z.infer<typeof PopoverAlignSchema>;

export const PopoverPropsSchema = z.object({
  open: z.boolean().optional().describe('Whether the popover panel is currently open.'),
  triggerLabel: z
    .string()
    .optional()
    .describe('Text label for the default button that toggles the popover.'),
  side: PopoverSideSchema.optional().describe('Preferred placement side relative to the trigger.'),
  align: PopoverAlignSchema.optional().describe('Alignment along the placement axis.')
});

export type PopoverProps = z.infer<typeof PopoverPropsSchema>;
