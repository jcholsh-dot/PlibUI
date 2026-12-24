import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const InputRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    label: import("zod").ZodOptional<import("zod").ZodString>;
    type: import("zod").ZodOptional<import("zod").ZodEnum<{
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
    name: import("zod").ZodOptional<import("zod").ZodString>;
    value: import("zod").ZodOptional<import("zod").ZodString>;
    placeholder: import("zod").ZodOptional<import("zod").ZodString>;
    hint: import("zod").ZodOptional<import("zod").ZodString>;
    error: import("zod").ZodOptional<import("zod").ZodString>;
    required: import("zod").ZodOptional<import("zod").ZodBoolean>;
    disabled: import("zod").ZodOptional<import("zod").ZodBoolean>;
    readonly: import("zod").ZodOptional<import("zod").ZodBoolean>;
}, import("zod/v4/core").$strip>>, {}, "">;
type InputRenderer = ReturnType<typeof InputRenderer>;
export default InputRenderer;
