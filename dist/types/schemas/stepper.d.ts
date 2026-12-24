import { z } from 'zod';
export declare const StepItemSchema: z.ZodObject<{
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodEnum<{
        complete: "complete";
        current: "current";
        upcoming: "upcoming";
    }>>;
}, z.core.$strip>;
export declare const StepperPropsSchema: z.ZodObject<{
    steps: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        status: z.ZodOptional<z.ZodEnum<{
            complete: "complete";
            current: "current";
            upcoming: "upcoming";
        }>>;
    }, z.core.$strip>>;
    activeStep: z.ZodOptional<z.ZodNumber>;
    orientation: z.ZodOptional<z.ZodEnum<{
        horizontal: "horizontal";
        vertical: "vertical";
    }>>;
    ariaLabel: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type StepItem = z.infer<typeof StepItemSchema>;
export type StepperProps = z.infer<typeof StepperPropsSchema>;
