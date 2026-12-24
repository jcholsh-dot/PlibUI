import { z } from 'zod';
export declare const TableColumnSchema: z.ZodObject<{
    key: z.ZodString;
    label: z.ZodString;
    align: z.ZodOptional<z.ZodEnum<{
        center: "center";
        left: "left";
        right: "right";
    }>>;
}, z.core.$strip>;
export declare const TablePropsSchema: z.ZodObject<{
    caption: z.ZodOptional<z.ZodString>;
    columns: z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        label: z.ZodString;
        align: z.ZodOptional<z.ZodEnum<{
            center: "center";
            left: "left";
            right: "right";
        }>>;
    }, z.core.$strip>>;
    rows: z.ZodArray<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodNull]>>>;
    striped: z.ZodOptional<z.ZodBoolean>;
    compact: z.ZodOptional<z.ZodBoolean>;
    emptyText: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type TableColumn = z.infer<typeof TableColumnSchema>;
export type TableProps = z.infer<typeof TablePropsSchema>;
