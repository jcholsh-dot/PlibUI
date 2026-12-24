import { z } from 'zod';

export const StepItemSchema = z
  .object({
    id: z.string().describe('Stable unique identifier for the step.'),
    label: z.string().describe('Short heading label displayed for the step.'),
    description: z.string().optional().describe('Optional supporting description for the step.'),
    status: z
      .enum(['complete', 'current', 'upcoming'])
      .optional()
      .describe('Explicit visual and semantic status overriding activeStep derivation.')
  })
  .describe('Single step definition for the Stepper primitive.');

export const StepperPropsSchema = z
  .object({
    steps: z.array(StepItemSchema).describe('Ordered sequence of steps in the flow.'),
    activeStep: z
      .number()
      .int()
      .min(0)
      .optional()
      .describe('Zero-based index of the active step used when step.status is omitted.'),
    orientation: z
      .enum(['horizontal', 'vertical'])
      .optional()
      .describe('Layout axis for arranging the step list.'),
    ariaLabel: z.string().optional().describe('Accessible landmark label for the stepper nav.')
  })
  .describe('Props schema for the Stepper primitive.');

export type StepItem = z.infer<typeof StepItemSchema>;
export type StepperProps = z.infer<typeof StepperPropsSchema>;
