import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const GridRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    cols: import("zod").ZodOptional<import("zod").ZodNumber>;
    tabletCols: import("zod").ZodOptional<import("zod").ZodNumber>;
    mobileCols: import("zod").ZodOptional<import("zod").ZodNumber>;
    gap: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<0>, import("zod").ZodLiteral<1>, import("zod").ZodLiteral<2>, import("zod").ZodLiteral<3>, import("zod").ZodLiteral<4>, import("zod").ZodLiteral<5>, import("zod").ZodLiteral<6>, import("zod").ZodLiteral<8>]>>;
    children: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodAny>>;
}, import("zod/v4/core").$strip>>, {}, "">;
type GridRenderer = ReturnType<typeof GridRenderer>;
export default GridRenderer;
