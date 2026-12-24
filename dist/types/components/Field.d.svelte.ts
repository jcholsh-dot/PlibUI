import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface FieldControlContext {
    id: string;
    describedBy: string | undefined;
    invalid: boolean;
}
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    label: string;
    hint?: string;
    error?: string;
    required?: boolean;
    forId?: string;
    class?: string;
    children?: Snippet<[FieldControlContext]>;
}
declare const Field: import("svelte").Component<Props, {}, "">;
type Field = ReturnType<typeof Field>;
export default Field;
