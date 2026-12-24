import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const TooltipRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    content: import("zod").ZodString;
    triggerLabel: import("zod").ZodOptional<import("zod").ZodString>;
    side: import("zod").ZodOptional<import("zod").ZodEnum<{
        bottom: "bottom";
        left: "left";
        right: "right";
        top: "top";
    }>>;
    delayDuration: import("zod").ZodOptional<import("zod").ZodNumber>;
    children: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodAny>>;
}, import("zod/v4/core").$strip>>, {}, "">;
type TooltipRenderer = ReturnType<typeof TooltipRenderer>;
export default TooltipRenderer;
