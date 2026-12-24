import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const AlertRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    tone: import("zod").ZodOptional<import("zod").ZodEnum<{
        danger: "danger";
        info: "info";
        success: "success";
        warning: "warning";
    }>>;
    title: import("zod").ZodOptional<import("zod").ZodString>;
    description: import("zod").ZodString;
    dismissible: import("zod").ZodOptional<import("zod").ZodBoolean>;
    children: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodAny>>;
}, import("zod/v4/core").$strip>>, {}, "">;
type AlertRenderer = ReturnType<typeof AlertRenderer>;
export default AlertRenderer;
