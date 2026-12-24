import { z } from 'zod';
import { GapSchema } from './common.js';

export const StackDirectionSchema = z.enum(['column', 'row', 'row-nowrap']);
export const StackAlignSchema = z.enum(['start', 'center', 'end', 'stretch']);
export const StackJustifySchema = z.enum(['start', 'center', 'end', 'between']);
export const StackElementSchema = z.enum([
  'div',
  'section',
  'article',
  'nav',
  'header',
  'footer',
  'main'
]);

export const StackPropsSchema = z.object({
  direction: StackDirectionSchema.optional().describe('Flex layout direction and wrapping mode.'),
  gap: GapSchema.optional().describe('Spacing scale step between child items.'),
  align: StackAlignSchema.optional().describe('Cross-axis alignment of child items.'),
  justify: StackJustifySchema.optional().describe('Main-axis distribution of child items.'),
  as: StackElementSchema.optional().describe('Semantic HTML element tag to render.')
});
export type StackProps = z.infer<typeof StackPropsSchema>;

export const GridPropsSchema = z.object({
  cols: z
    .number()
    .int()
    .positive()
    .optional()
    .describe('Number of columns at desktop width (1024px and up).'),
  tabletCols: z
    .number()
    .int()
    .positive()
    .optional()
    .describe('Number of columns at tablet width (640px to 1023px). Defaults to cols.'),
  mobileCols: z
    .number()
    .int()
    .positive()
    .optional()
    .describe('Number of columns below 640px width.'),
  gap: GapSchema.optional().describe('Spacing scale step between grid items.')
});
export type GridProps = z.infer<typeof GridPropsSchema>;
