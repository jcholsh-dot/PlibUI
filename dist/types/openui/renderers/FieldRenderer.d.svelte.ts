import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const FieldRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    label: import("zod").ZodString;
    hint: import("zod").ZodOptional<import("zod").ZodString>;
    error: import("zod").ZodOptional<import("zod").ZodString>;
    required: import("zod").ZodOptional<import("zod").ZodBoolean>;
    forId: import("zod").ZodOptional<import("zod").ZodString>;
    children: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodAny>>;
}, import("zod/v4/core").$strip>>, {}, "">;
type FieldRenderer = ReturnType<typeof FieldRenderer>;
export default FieldRenderer;
