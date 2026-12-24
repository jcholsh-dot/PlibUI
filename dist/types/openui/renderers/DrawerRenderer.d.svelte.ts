import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const DrawerRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    open: import("zod").ZodOptional<import("zod").ZodBoolean>;
    title: import("zod").ZodString;
    description: import("zod").ZodOptional<import("zod").ZodString>;
    side: import("zod").ZodOptional<import("zod").ZodEnum<{
        bottom: "bottom";
        left: "left";
        right: "right";
    }>>;
    closeLabel: import("zod").ZodOptional<import("zod").ZodString>;
    children: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodAny>>;
}, import("zod/v4/core").$strip>>, {}, "">;
type DrawerRenderer = ReturnType<typeof DrawerRenderer>;
export default DrawerRenderer;
