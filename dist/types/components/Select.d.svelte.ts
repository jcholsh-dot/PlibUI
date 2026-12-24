import type { HTMLButtonAttributes } from 'svelte/elements';
import type { SelectOption } from '../schemas/select.js';
interface Props extends Omit<HTMLButtonAttributes, 'value' | 'onchange'> {
    value?: string | undefined;
    options: SelectOption[];
    label?: string;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    name?: string;
    hint?: string;
    error?: string;
    id?: string;
    onchange?: (value: string) => void;
    class?: string;
}
declare const Select__SvelteComponent_: import("svelte").Component<Props, {}, "value">;
type Select__SvelteComponent_ = ReturnType<typeof Select__SvelteComponent_>;
export default Select__SvelteComponent_;
