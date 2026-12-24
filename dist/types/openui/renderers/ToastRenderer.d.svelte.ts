import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const ToastRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    toasts: import("zod").ZodArray<import("zod").ZodObject<{
        id: import("zod").ZodString;
        tone: import("zod").ZodOptional<import("zod").ZodEnum<{
            danger: "danger";
            info: "info";
            success: "success";
            warning: "warning";
        }>>;
        title: import("zod").ZodString;
        description: import("zod").ZodOptional<import("zod").ZodString>;
        durationMs: import("zod").ZodOptional<import("zod").ZodNumber>;
    }, import("zod/v4/core").$strip>>;
    ariaLabel: import("zod").ZodOptional<import("zod").ZodString>;
}, import("zod/v4/core").$strip>>, {}, "">;
type ToastRenderer = ReturnType<typeof ToastRenderer>;
export default ToastRenderer;
