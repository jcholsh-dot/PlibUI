import { z } from 'zod';

export const DrawerSideSchema = z.enum(['right', 'left', 'bottom']);
export type DrawerSide = z.infer<typeof DrawerSideSchema>;

export const DrawerPropsSchema = z.object({
  open: z.boolean().optional().describe('Whether the drawer dialog is currently open.'),
  title: z.string().describe('Accessible heading displayed at the top of the drawer.'),
  description: z
    .string()
    .optional()
    .describe('Optional supporting copy displayed beneath the drawer title.'),
  side: DrawerSideSchema.optional().describe('Viewport edge from which the drawer enters.'),
  closeLabel: z
    .string()
    .optional()
    .describe('Accessible label for the drawer dismiss button.')
});

export type DrawerProps = z.infer<typeof DrawerPropsSchema>;
