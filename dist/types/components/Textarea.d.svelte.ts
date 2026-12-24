import type { HTMLTextareaAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLTextareaAttributes, 'value'> {
    value?: string;
    label?: string;
    hint?: string;
    error?: string;
    required?: boolean;
    rows?: number;
    id?: string;
    class?: string;
}
declare const Textarea: import("svelte").Component<Props, {}, "value">;
type Textarea = ReturnType<typeof Textarea>;
export default Textarea;
