import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const DropdownMenuRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    triggerLabel: import("zod").ZodString;
    items: import("zod").ZodArray<import("zod").ZodObject<{
        id: import("zod").ZodString;
        label: import("zod").ZodString;
        disabled: import("zod").ZodOptional<import("zod").ZodBoolean>;
        danger: import("zod").ZodOptional<import("zod").ZodBoolean>;
        separator: import("zod").ZodOptional<import("zod").ZodBoolean>;
    }, import("zod/v4/core").$strip>>;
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
}, import("zod/v4/core").$strip>>, {}, "">;
type DropdownMenuRenderer = ReturnType<typeof DropdownMenuRenderer>;
export default DropdownMenuRenderer;
