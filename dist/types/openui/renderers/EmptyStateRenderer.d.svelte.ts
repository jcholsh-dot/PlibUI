import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const EmptyStateRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    title: import("zod").ZodString;
    description: import("zod").ZodOptional<import("zod").ZodString>;
    children: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodAny>>;
}, import("zod/v4/core").$strip>>, {}, "">;
type EmptyStateRenderer = ReturnType<typeof EmptyStateRenderer>;
export default EmptyStateRenderer;
