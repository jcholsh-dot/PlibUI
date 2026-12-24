import { z } from 'zod';
/** Shared semantic tone enum used across Badge, Alert, and future components. */
export declare const ToneSchema: z.ZodEnum<{
    danger: "danger";
    info: "info";
    neutral: "neutral";
    primary: "primary";
    success: "success";
    warning: "warning";
}>;
export type Tone = z.infer<typeof ToneSchema>;
export declare const AlertToneSchema: z.ZodEnum<{
    danger: "danger";
    info: "info";
    success: "success";
    warning: "warning";
}>;
export type AlertTone = z.infer<typeof AlertToneSchema>;
export declare const GapSchema: z.ZodUnion<readonly [z.ZodLiteral<0>, z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>, z.ZodLiteral<5>, z.ZodLiteral<6>, z.ZodLiteral<8>]>;
export type Gap = z.infer<typeof GapSchema>;
export declare const SizeSchema: z.ZodEnum<{
    lg: "lg";
    md: "md";
    sm: "sm";
}>;
export type Size = z.infer<typeof SizeSchema>;
