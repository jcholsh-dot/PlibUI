import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const SelectRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    label: import("zod").ZodOptional<import("zod").ZodString>;
    placeholder: import("zod").ZodOptional<import("zod").ZodString>;
    value: import("zod").ZodOptional<import("zod").ZodString>;
    options: import("zod").ZodArray<import("zod").ZodObject<{
        value: import("zod").ZodString;
        label: import("zod").ZodString;
        disabled: import("zod").ZodOptional<import("zod").ZodBoolean>;
    }, import("zod/v4/core").$strip>>;
    disabled: import("zod").ZodOptional<import("zod").ZodBoolean>;
    required: import("zod").ZodOptional<import("zod").ZodBoolean>;
    name: import("zod").ZodOptional<import("zod").ZodString>;
    error: import("zod").ZodOptional<import("zod").ZodString>;
    hint: import("zod").ZodOptional<import("zod").ZodString>;
}, import("zod/v4/core").$strip>>, {}, "">;
type SelectRenderer = ReturnType<typeof SelectRenderer>;
export default SelectRenderer;
