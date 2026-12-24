import { type DropdownMenuTriggerProps } from 'bits-ui';
import type { Snippet } from 'svelte';
import type { DropdownMenuItem } from '../schemas/dropdown-menu.js';
type OwnProps = {
    open?: boolean;
    triggerLabel: string;
    items: DropdownMenuItem[];
    side?: 'top' | 'right' | 'bottom' | 'left';
    align?: 'start' | 'center' | 'end';
    onselect?: (item: DropdownMenuItem) => void;
    trigger?: Snippet;
    class?: string;
};
type Props = OwnProps & Omit<DropdownMenuTriggerProps, keyof OwnProps | 'child' | 'children' | 'ref' | 'onselect'>;
declare const DropdownMenu__SvelteComponent_: import("svelte").Component<Props, {}, "open">;
type DropdownMenu__SvelteComponent_ = ReturnType<typeof DropdownMenu__SvelteComponent_>;
export default DropdownMenu__SvelteComponent_;
