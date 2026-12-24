import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const TableRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    caption: import("zod").ZodOptional<import("zod").ZodString>;
    columns: import("zod").ZodArray<import("zod").ZodObject<{
        key: import("zod").ZodString;
        label: import("zod").ZodString;
        align: import("zod").ZodOptional<import("zod").ZodEnum<{
            center: "center";
            left: "left";
            right: "right";
        }>>;
    }, import("zod/v4/core").$strip>>;
    rows: import("zod").ZodArray<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodNumber, import("zod").ZodBoolean, import("zod").ZodNull]>>>;
    striped: import("zod").ZodOptional<import("zod").ZodBoolean>;
    compact: import("zod").ZodOptional<import("zod").ZodBoolean>;
    emptyText: import("zod").ZodOptional<import("zod").ZodString>;
}, import("zod/v4/core").$strip>>, {}, "">;
type TableRenderer = ReturnType<typeof TableRenderer>;
export default TableRenderer;
