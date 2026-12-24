import { z } from 'zod';

export const DropdownMenuItemSchema = z
  .object({
    id: z.string().describe('Unique identifier for the menu item or separator.'),
    label: z.string().describe('Visible text label for the menu item.'),
    disabled: z.boolean().optional().describe('Disables activation of this menu item when true.'),
    danger: z.boolean().optional().describe('Applies destructive danger styling when true.'),
    separator: z.boolean().optional().describe('Renders a visual separator instead of an item.')
  })
  .describe('Item schema for entries rendered inside DropdownMenu.');

export const DropdownMenuPropsSchema = z
  .object({
    triggerLabel: z.string().describe('Visible text label for the default menu trigger button.'),
    items: z
      .array(DropdownMenuItemSchema)
      .describe('Ordered list of menu items and separators displayed when open.'),
    side: z
      .enum(['top', 'right', 'bottom', 'left'])
      .optional()
      .describe('Preferred side relative to the trigger where the menu opens.'),
    align: z
      .enum(['start', 'center', 'end'])
      .optional()
      .describe('Alignment of the menu along the trigger edge.')
  })
  .describe('Props schema for the DropdownMenu primitive.');

export type DropdownMenuItem = z.infer<typeof DropdownMenuItemSchema>;
export type DropdownMenuProps = z.infer<typeof DropdownMenuPropsSchema>;
