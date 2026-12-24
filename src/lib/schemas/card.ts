import { z } from 'zod';

export const CardVariantSchema = z.enum(['default', 'container', 'inset', 'flat']);
export const CardPaddingSchema = z.enum(['none', 'sm', 'md', 'lg']);

export const CardPropsSchema = z.object({
  title: z.string().optional().describe('Heading text displayed in the card header.'),
  description: z.string().optional().describe('Supporting subtitle displayed beneath the title.'),
  variant: CardVariantSchema.optional().describe('Visual surface style of the card.'),
  padding: CardPaddingSchema.optional().describe('Internal padding size override.'),
  interactive: z
    .boolean()
    .optional()
    .describe('Enables hover elevation feedback for interactive cards.')
});
export type CardProps = z.infer<typeof CardPropsSchema>;
