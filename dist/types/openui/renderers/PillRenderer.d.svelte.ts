import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const PillRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    label: import("zod").ZodString;
    tone: import("zod").ZodOptional<import("zod").ZodEnum<{
        danger: "danger";
        info: "info";
        neutral: "neutral";
        primary: "primary";
        success: "success";
        warning: "warning";
    }>>;
    outline: import("zod").ZodOptional<import("zod").ZodBoolean>;
    dot: import("zod").ZodOptional<import("zod").ZodBoolean>;
}, import("zod/v4/core").$strip>>, {}, "">;
type PillRenderer = ReturnType<typeof PillRenderer>;
export default PillRenderer;
