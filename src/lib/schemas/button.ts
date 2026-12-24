import { z } from 'zod';
import { SizeSchema } from './common.js';

export const ButtonVariantSchema = z.enum(['primary', 'secondary', 'soft', 'ghost', 'danger']);
export const ButtonTypeSchema = z.enum(['button', 'submit', 'reset']);

export const ButtonPropsSchema = z.object({
  label: z.string().optional(),
  variant: ButtonVariantSchema.optional(),
  size: SizeSchema.optional(),
  type: ButtonTypeSchema.optional(),
  href: z.string().optional(),
  disabled: z.boolean().optional(),
  loading: z.boolean().optional(),
  pill: z.boolean().optional(),
  fullWidth: z.boolean().optional()
});

export type ButtonProps = z.infer<typeof ButtonPropsSchema>;
