import { z } from 'zod';
import { SizeSchema } from './common.js';

export const ModalSizeSchema = SizeSchema;
export type ModalSize = z.infer<typeof ModalSizeSchema>;

export const ModalPropsSchema = z.object({
  open: z.boolean().optional().describe('Whether the modal dialog is currently open.'),
  title: z.string().describe('Accessible heading displayed at the top of the modal dialog.'),
  description: z
    .string()
    .optional()
    .describe('Optional supporting copy displayed beneath the modal title.'),
  size: ModalSizeSchema.optional().describe('Dialog width preset (sm, md, or lg).'),
  closeLabel: z
    .string()
    .optional()
    .describe('Accessible label for the modal dismiss button.')
});

export type ModalProps = z.infer<typeof ModalPropsSchema>;
