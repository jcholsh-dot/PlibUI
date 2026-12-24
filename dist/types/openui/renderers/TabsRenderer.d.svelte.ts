import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const TabsRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    value: import("zod").ZodOptional<import("zod").ZodString>;
    tabs: import("zod").ZodArray<import("zod").ZodObject<{
        value: import("zod").ZodString;
        label: import("zod").ZodString;
        content: import("zod").ZodOptional<import("zod").ZodString>;
        disabled: import("zod").ZodOptional<import("zod").ZodBoolean>;
    }, import("zod/v4/core").$strip>>;
    ariaLabel: import("zod").ZodOptional<import("zod").ZodString>;
}, import("zod/v4/core").$strip>>, {}, "">;
type TabsRenderer = ReturnType<typeof TabsRenderer>;
export default TabsRenderer;
