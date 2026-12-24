import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const StatCardRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    label: import("zod").ZodString;
    value: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodNumber]>;
    delta: import("zod").ZodOptional<import("zod").ZodString>;
    trend: import("zod").ZodOptional<import("zod").ZodEnum<{
        down: "down";
        flat: "flat";
        up: "up";
    }>>;
    hint: import("zod").ZodOptional<import("zod").ZodString>;
}, import("zod/v4/core").$strip>>, {}, "">;
type StatCardRenderer = ReturnType<typeof StatCardRenderer>;
export default StatCardRenderer;
