import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const DatePickerRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    label: import("zod").ZodOptional<import("zod").ZodString>;
    value: import("zod").ZodOptional<import("zod").ZodISODate>;
    minValue: import("zod").ZodOptional<import("zod").ZodISODate>;
    maxValue: import("zod").ZodOptional<import("zod").ZodISODate>;
    disabled: import("zod").ZodOptional<import("zod").ZodBoolean>;
    required: import("zod").ZodOptional<import("zod").ZodBoolean>;
    hint: import("zod").ZodOptional<import("zod").ZodString>;
    error: import("zod").ZodOptional<import("zod").ZodString>;
    name: import("zod").ZodOptional<import("zod").ZodString>;
    locale: import("zod").ZodOptional<import("zod").ZodString>;
}, import("zod/v4/core").$strip>>, {}, "">;
type DatePickerRenderer = ReturnType<typeof DatePickerRenderer>;
export default DatePickerRenderer;
