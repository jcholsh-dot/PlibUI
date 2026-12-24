import { z } from 'zod';
export declare const StackDirectionSchema: z.ZodEnum<{
    column: "column";
    row: "row";
    "row-nowrap": "row-nowrap";
}>;
export declare const StackAlignSchema: z.ZodEnum<{
    center: "center";
    end: "end";
    start: "start";
    stretch: "stretch";
}>;
export declare const StackJustifySchema: z.ZodEnum<{
    between: "between";
    center: "center";
    end: "end";
    start: "start";
}>;
export declare const StackElementSchema: z.ZodEnum<{
    article: "article";
    div: "div";
    footer: "footer";
    header: "header";
    main: "main";
    nav: "nav";
    section: "section";
}>;
export declare const StackPropsSchema: z.ZodObject<{
    direction: z.ZodOptional<z.ZodEnum<{
        column: "column";
        row: "row";
        "row-nowrap": "row-nowrap";
    }>>;
    gap: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<0>, z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>, z.ZodLiteral<5>, z.ZodLiteral<6>, z.ZodLiteral<8>]>>;
    align: z.ZodOptional<z.ZodEnum<{
        center: "center";
        end: "end";
        start: "start";
        stretch: "stretch";
    }>>;
    justify: z.ZodOptional<z.ZodEnum<{
        between: "between";
        center: "center";
        end: "end";
        start: "start";
    }>>;
    as: z.ZodOptional<z.ZodEnum<{
        article: "article";
        div: "div";
        footer: "footer";
        header: "header";
        main: "main";
        nav: "nav";
        section: "section";
    }>>;
}, z.core.$strip>;
export type StackProps = z.infer<typeof StackPropsSchema>;
export declare const GridPropsSchema: z.ZodObject<{
    cols: z.ZodOptional<z.ZodNumber>;
    tabletCols: z.ZodOptional<z.ZodNumber>;
    mobileCols: z.ZodOptional<z.ZodNumber>;
    gap: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<0>, z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>, z.ZodLiteral<5>, z.ZodLiteral<6>, z.ZodLiteral<8>]>>;
}, z.core.$strip>;
export type GridProps = z.infer<typeof GridPropsSchema>;
