import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const PopoverRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    open: import("zod").ZodOptional<import("zod").ZodBoolean>;
    triggerLabel: import("zod").ZodOptional<import("zod").ZodString>;
    side: import("zod").ZodOptional<import("zod").ZodEnum<{
        bottom: "bottom";
        left: "left";
        right: "right";
        top: "top";
    }>>;
    align: import("zod").ZodOptional<import("zod").ZodEnum<{
        center: "center";
        end: "end";
        start: "start";
    }>>;
    children: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodAny>>;
}, import("zod/v4/core").$strip>>, {}, "">;
type PopoverRenderer = ReturnType<typeof PopoverRenderer>;
export default PopoverRenderer;
