import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const ButtonRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    label: import("zod").ZodOptional<import("zod").ZodString>;
    variant: import("zod").ZodOptional<import("zod").ZodEnum<{
        danger: "danger";
        ghost: "ghost";
        primary: "primary";
        secondary: "secondary";
        soft: "soft";
    }>>;
    size: import("zod").ZodOptional<import("zod").ZodEnum<{
        lg: "lg";
        md: "md";
        sm: "sm";
    }>>;
    type: import("zod").ZodOptional<import("zod").ZodEnum<{
        button: "button";
        reset: "reset";
        submit: "submit";
    }>>;
    href: import("zod").ZodOptional<import("zod").ZodString>;
    disabled: import("zod").ZodOptional<import("zod").ZodBoolean>;
    loading: import("zod").ZodOptional<import("zod").ZodBoolean>;
    pill: import("zod").ZodOptional<import("zod").ZodBoolean>;
    fullWidth: import("zod").ZodOptional<import("zod").ZodBoolean>;
}, import("zod/v4/core").$strip>>, {}, "">;
type ButtonRenderer = ReturnType<typeof ButtonRenderer>;
export default ButtonRenderer;
