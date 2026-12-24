import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const CardRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    title: import("zod").ZodOptional<import("zod").ZodString>;
    description: import("zod").ZodOptional<import("zod").ZodString>;
    variant: import("zod").ZodOptional<import("zod").ZodEnum<{
        container: "container";
        default: "default";
        flat: "flat";
        inset: "inset";
    }>>;
    padding: import("zod").ZodOptional<import("zod").ZodEnum<{
        lg: "lg";
        md: "md";
        none: "none";
        sm: "sm";
    }>>;
    interactive: import("zod").ZodOptional<import("zod").ZodBoolean>;
    children: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodAny>>;
}, import("zod/v4/core").$strip>>, {}, "">;
type CardRenderer = ReturnType<typeof CardRenderer>;
export default CardRenderer;
