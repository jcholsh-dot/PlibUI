import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const TextareaRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    label: import("zod").ZodOptional<import("zod").ZodString>;
    name: import("zod").ZodOptional<import("zod").ZodString>;
    value: import("zod").ZodOptional<import("zod").ZodString>;
    placeholder: import("zod").ZodOptional<import("zod").ZodString>;
    rows: import("zod").ZodOptional<import("zod").ZodNumber>;
    hint: import("zod").ZodOptional<import("zod").ZodString>;
    error: import("zod").ZodOptional<import("zod").ZodString>;
    required: import("zod").ZodOptional<import("zod").ZodBoolean>;
    disabled: import("zod").ZodOptional<import("zod").ZodBoolean>;
    readonly: import("zod").ZodOptional<import("zod").ZodBoolean>;
}, import("zod/v4/core").$strip>>, {}, "">;
type TextareaRenderer = ReturnType<typeof TextareaRenderer>;
export default TextareaRenderer;
