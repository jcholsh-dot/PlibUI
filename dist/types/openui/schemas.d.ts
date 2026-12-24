import { z } from 'zod';
/** Permissive child array schema for OpenUI Lang composition nodes (optional subpath only). */
export declare const OpenUIChildrenSchema: z.ZodOptional<z.ZodArray<z.ZodAny>>;
export declare const OpenUIStackPropsSchema: z.ZodObject<{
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
    children: z.ZodOptional<z.ZodArray<z.ZodAny>>;
}, z.core.$strip>;
export declare const OpenUIGridPropsSchema: z.ZodObject<{
    cols: z.ZodOptional<z.ZodNumber>;
    tabletCols: z.ZodOptional<z.ZodNumber>;
    mobileCols: z.ZodOptional<z.ZodNumber>;
    gap: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<0>, z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>, z.ZodLiteral<5>, z.ZodLiteral<6>, z.ZodLiteral<8>]>>;
    children: z.ZodOptional<z.ZodArray<z.ZodAny>>;
}, z.core.$strip>;
export declare const OpenUICardPropsSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    variant: z.ZodOptional<z.ZodEnum<{
        container: "container";
        default: "default";
        flat: "flat";
        inset: "inset";
    }>>;
    padding: z.ZodOptional<z.ZodEnum<{
        lg: "lg";
        md: "md";
        none: "none";
        sm: "sm";
    }>>;
    interactive: z.ZodOptional<z.ZodBoolean>;
    children: z.ZodOptional<z.ZodArray<z.ZodAny>>;
}, z.core.$strip>;
export declare const OpenUIButtonPropsSchema: z.ZodObject<{
    label: z.ZodOptional<z.ZodString>;
    variant: z.ZodOptional<z.ZodEnum<{
        danger: "danger";
        ghost: "ghost";
        primary: "primary";
        secondary: "secondary";
        soft: "soft";
    }>>;
    size: z.ZodOptional<z.ZodEnum<{
        lg: "lg";
        md: "md";
        sm: "sm";
    }>>;
    type: z.ZodOptional<z.ZodEnum<{
        button: "button";
        reset: "reset";
        submit: "submit";
    }>>;
    href: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    loading: z.ZodOptional<z.ZodBoolean>;
    pill: z.ZodOptional<z.ZodBoolean>;
    fullWidth: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const OpenUIBadgePropsSchema: z.ZodObject<{
    label: z.ZodString;
    tone: z.ZodOptional<z.ZodEnum<{
        danger: "danger";
        info: "info";
        neutral: "neutral";
        primary: "primary";
        success: "success";
        warning: "warning";
    }>>;
    pill: z.ZodOptional<z.ZodBoolean>;
    outline: z.ZodOptional<z.ZodBoolean>;
    dot: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const OpenUIPillPropsSchema: z.ZodObject<{
    label: z.ZodString;
    tone: z.ZodOptional<z.ZodEnum<{
        danger: "danger";
        info: "info";
        neutral: "neutral";
        primary: "primary";
        success: "success";
        warning: "warning";
    }>>;
    outline: z.ZodOptional<z.ZodBoolean>;
    dot: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const OpenUIStatCardPropsSchema: z.ZodObject<{
    label: z.ZodString;
    value: z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>;
    delta: z.ZodOptional<z.ZodString>;
    trend: z.ZodOptional<z.ZodEnum<{
        down: "down";
        flat: "flat";
        up: "up";
    }>>;
    hint: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const OpenUIFieldPropsSchema: z.ZodObject<{
    label: z.ZodString;
    hint: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodString>;
    required: z.ZodOptional<z.ZodBoolean>;
    forId: z.ZodOptional<z.ZodString>;
    children: z.ZodOptional<z.ZodArray<z.ZodAny>>;
}, z.core.$strip>;
export declare const OpenUIInputPropsSchema: z.ZodObject<{
    label: z.ZodOptional<z.ZodString>;
    type: z.ZodOptional<z.ZodEnum<{
        date: "date";
        email: "email";
        number: "number";
        password: "password";
        search: "search";
        tel: "tel";
        text: "text";
        time: "time";
        url: "url";
    }>>;
    name: z.ZodOptional<z.ZodString>;
    value: z.ZodOptional<z.ZodString>;
    placeholder: z.ZodOptional<z.ZodString>;
    hint: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodString>;
    required: z.ZodOptional<z.ZodBoolean>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    readonly: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const OpenUITextareaPropsSchema: z.ZodObject<{
    label: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    value: z.ZodOptional<z.ZodString>;
    placeholder: z.ZodOptional<z.ZodString>;
    rows: z.ZodOptional<z.ZodNumber>;
    hint: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodString>;
    required: z.ZodOptional<z.ZodBoolean>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    readonly: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const OpenUITablePropsSchema: z.ZodObject<{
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
export declare const OpenUIEmptyStatePropsSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    children: z.ZodOptional<z.ZodArray<z.ZodAny>>;
}, z.core.$strip>;
export declare const OpenUIAlertPropsSchema: z.ZodObject<{
    tone: z.ZodOptional<z.ZodEnum<{
        danger: "danger";
        info: "info";
        success: "success";
        warning: "warning";
    }>>;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodString;
    dismissible: z.ZodOptional<z.ZodBoolean>;
    children: z.ZodOptional<z.ZodArray<z.ZodAny>>;
}, z.core.$strip>;
export declare const OpenUIStepperPropsSchema: z.ZodObject<{
    steps: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        status: z.ZodOptional<z.ZodEnum<{
            complete: "complete";
            current: "current";
            upcoming: "upcoming";
        }>>;
    }, z.core.$strip>>;
    activeStep: z.ZodOptional<z.ZodNumber>;
    orientation: z.ZodOptional<z.ZodEnum<{
        horizontal: "horizontal";
        vertical: "vertical";
    }>>;
    ariaLabel: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const OpenUIModalPropsSchema: z.ZodObject<{
    open: z.ZodOptional<z.ZodBoolean>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    size: z.ZodOptional<z.ZodEnum<{
        lg: "lg";
        md: "md";
        sm: "sm";
    }>>;
    closeLabel: z.ZodOptional<z.ZodString>;
    children: z.ZodOptional<z.ZodArray<z.ZodAny>>;
}, z.core.$strip>;
export declare const OpenUIDrawerPropsSchema: z.ZodObject<{
    open: z.ZodOptional<z.ZodBoolean>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    side: z.ZodOptional<z.ZodEnum<{
        bottom: "bottom";
        left: "left";
        right: "right";
    }>>;
    closeLabel: z.ZodOptional<z.ZodString>;
    children: z.ZodOptional<z.ZodArray<z.ZodAny>>;
}, z.core.$strip>;
export declare const OpenUIPopoverPropsSchema: z.ZodObject<{
    open: z.ZodOptional<z.ZodBoolean>;
    triggerLabel: z.ZodOptional<z.ZodString>;
    side: z.ZodOptional<z.ZodEnum<{
        bottom: "bottom";
        left: "left";
        right: "right";
        top: "top";
    }>>;
    align: z.ZodOptional<z.ZodEnum<{
        center: "center";
        end: "end";
        start: "start";
    }>>;
    children: z.ZodOptional<z.ZodArray<z.ZodAny>>;
}, z.core.$strip>;
export declare const OpenUISelectPropsSchema: z.ZodObject<{
    label: z.ZodOptional<z.ZodString>;
    placeholder: z.ZodOptional<z.ZodString>;
    value: z.ZodOptional<z.ZodString>;
    options: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    required: z.ZodOptional<z.ZodBoolean>;
    name: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodString>;
    hint: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const OpenUIComboboxPropsSchema: z.ZodObject<{
    label: z.ZodOptional<z.ZodString>;
    placeholder: z.ZodOptional<z.ZodString>;
    value: z.ZodOptional<z.ZodString>;
    options: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    emptyText: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    error: z.ZodOptional<z.ZodString>;
    hint: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const OpenUIDropdownMenuPropsSchema: z.ZodObject<{
    triggerLabel: z.ZodString;
    items: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        disabled: z.ZodOptional<z.ZodBoolean>;
        danger: z.ZodOptional<z.ZodBoolean>;
        separator: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    side: z.ZodOptional<z.ZodEnum<{
        bottom: "bottom";
        left: "left";
        right: "right";
        top: "top";
    }>>;
    align: z.ZodOptional<z.ZodEnum<{
        center: "center";
        end: "end";
        start: "start";
    }>>;
}, z.core.$strip>;
export declare const OpenUITabsPropsSchema: z.ZodObject<{
    value: z.ZodOptional<z.ZodString>;
    tabs: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        content: z.ZodOptional<z.ZodString>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    ariaLabel: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const OpenUITooltipPropsSchema: z.ZodObject<{
    content: z.ZodString;
    triggerLabel: z.ZodOptional<z.ZodString>;
    side: z.ZodOptional<z.ZodEnum<{
        bottom: "bottom";
        left: "left";
        right: "right";
        top: "top";
    }>>;
    delayDuration: z.ZodOptional<z.ZodNumber>;
    children: z.ZodOptional<z.ZodArray<z.ZodAny>>;
}, z.core.$strip>;
export declare const OpenUIDatePickerPropsSchema: z.ZodObject<{
    label: z.ZodOptional<z.ZodString>;
    value: z.ZodOptional<z.ZodISODate>;
    minValue: z.ZodOptional<z.ZodISODate>;
    maxValue: z.ZodOptional<z.ZodISODate>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    required: z.ZodOptional<z.ZodBoolean>;
    hint: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    locale: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const OpenUIToastPropsSchema: z.ZodObject<{
    toasts: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        tone: z.ZodOptional<z.ZodEnum<{
            danger: "danger";
            info: "info";
            success: "success";
            warning: "warning";
        }>>;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        durationMs: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    ariaLabel: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
