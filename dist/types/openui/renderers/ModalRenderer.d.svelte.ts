import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const ModalRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    open: import("zod").ZodOptional<import("zod").ZodBoolean>;
    title: import("zod").ZodString;
    description: import("zod").ZodOptional<import("zod").ZodString>;
    size: import("zod").ZodOptional<import("zod").ZodEnum<{
        lg: "lg";
        md: "md";
        sm: "sm";
    }>>;
    closeLabel: import("zod").ZodOptional<import("zod").ZodString>;
    children: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodAny>>;
}, import("zod/v4/core").$strip>>, {}, "">;
type ModalRenderer = ReturnType<typeof ModalRenderer>;
export default ModalRenderer;
