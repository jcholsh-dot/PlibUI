import { z } from 'zod';

export const TabItemSchema = z
  .object({
    value: z.string().min(1).describe('Unique identifier for the tab item.'),
    label: z.string().min(1).describe('Visible tab trigger label.'),
    content: z.string().optional().describe('Optional plain-text panel content.'),
    disabled: z.boolean().optional().describe('Disables selecting this tab when true.')
  })
  .describe('Single tab entry for the Tabs component.');

export const TabsPropsSchema = z
  .object({
    value: z.string().optional().describe('Currently active tab value.'),
    tabs: z.array(TabItemSchema).describe('Ordered list of tabs to display.'),
    ariaLabel: z.string().optional().describe('Accessible label for the tab list.')
  })
  .describe('Props schema for the Tabs primitive.');

export type TabItem = z.infer<typeof TabItemSchema>;
export type TabsProps = z.infer<typeof TabsPropsSchema>;
