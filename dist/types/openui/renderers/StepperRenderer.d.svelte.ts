import type { ComponentRenderProps } from '@openuidev/svelte-lang';
declare const StepperRenderer: import("svelte").Component<ComponentRenderProps<import("zod").ZodObject<{
    steps: import("zod").ZodArray<import("zod").ZodObject<{
        id: import("zod").ZodString;
        label: import("zod").ZodString;
        description: import("zod").ZodOptional<import("zod").ZodString>;
        status: import("zod").ZodOptional<import("zod").ZodEnum<{
            complete: "complete";
            current: "current";
            upcoming: "upcoming";
        }>>;
    }, import("zod/v4/core").$strip>>;
    activeStep: import("zod").ZodOptional<import("zod").ZodNumber>;
    orientation: import("zod").ZodOptional<import("zod").ZodEnum<{
        horizontal: "horizontal";
        vertical: "vertical";
    }>>;
    ariaLabel: import("zod").ZodOptional<import("zod").ZodString>;
}, import("zod/v4/core").$strip>>, {}, "">;
type StepperRenderer = ReturnType<typeof StepperRenderer>;
export default StepperRenderer;
