import type { HTMLInputAttributes } from 'svelte/elements';
import type { SelectOption } from '../schemas/select.js';
interface Props extends Omit<HTMLInputAttributes, 'value' | 'type' | 'onchange'> {
    value?: string | undefined;
    inputValue?: string;
    options: SelectOption[];
    label?: string;
    placeholder?: string;
    emptyText?: string;
    disabled?: boolean;
    name?: string;
    hint?: string;
    error?: string;
    id?: string;
    onchange?: (value: string) => void;
    class?: string;
}
declare const Combobox__SvelteComponent_: import("svelte").Component<Props, {}, "inputValue" | "value">;
type Combobox__SvelteComponent_ = ReturnType<typeof Combobox__SvelteComponent_>;
export default Combobox__SvelteComponent_;
