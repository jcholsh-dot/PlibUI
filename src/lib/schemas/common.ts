import { z } from 'zod';

/** Shared semantic tone enum used across Badge, Alert, and future components. */
export const ToneSchema = z.enum(['neutral', 'primary', 'success', 'warning', 'danger', 'info']);
export type Tone = z.infer<typeof ToneSchema>;

export const AlertToneSchema = z.enum(['info', 'success', 'warning', 'danger']);
export type AlertTone = z.infer<typeof AlertToneSchema>;

export const GapSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
  z.literal(6),
  z.literal(8)
]);
export type Gap = z.infer<typeof GapSchema>;

export const SizeSchema = z.enum(['sm', 'md', 'lg']);
export type Size = z.infer<typeof SizeSchema>;
