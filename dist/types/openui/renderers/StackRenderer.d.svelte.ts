import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const StackRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    direction: import("zod").ZodOptional<import("zod").ZodEnum<{
        column: "column";
        row: "row";
        "row-nowrap": "row-nowrap";
    }>>;
    gap: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<0>, import("zod").ZodLiteral<1>, import("zod").ZodLiteral<2>, import("zod").ZodLiteral<3>, import("zod").ZodLiteral<4>, import("zod").ZodLiteral<5>, import("zod").ZodLiteral<6>, import("zod").ZodLiteral<8>]>>;
    align: import("zod").ZodOptional<import("zod").ZodEnum<{
        center: "center";
        end: "end";
        start: "start";
        stretch: "stretch";
    }>>;
    justify: import("zod").ZodOptional<import("zod").ZodEnum<{
        between: "between";
        center: "center";
        end: "end";
        start: "start";
    }>>;
    as: import("zod").ZodOptional<import("zod").ZodEnum<{
        article: "article";
        div: "div";
        footer: "footer";
        header: "header";
        main: "main";
        nav: "nav";
        section: "section";
    }>>;
    children: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodAny>>;
}, import("zod/v4/core").$strip>>, {}, "">;
type StackRenderer = ReturnType<typeof StackRenderer>;
export default StackRenderer;
