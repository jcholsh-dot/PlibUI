import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { PopoverAlign, PopoverSide } from '../schemas/popover.js';
type OwnProps = {
    open?: boolean;
    triggerLabel?: string;
    side?: PopoverSide;
    align?: PopoverAlign;
    sideOffset?: number;
    onopenchange?: (open: boolean) => void;
    trigger?: Snippet;
    children?: Snippet;
    class?: string;
    id?: string;
};
type Props = OwnProps & Omit<HTMLAttributes<HTMLDivElement>, keyof OwnProps | 'style' | 'dir'>;
declare const Popover__SvelteComponent_: import("svelte").Component<Props, {}, "open">;
type Popover__SvelteComponent_ = ReturnType<typeof Popover__SvelteComponent_>;
export default Popover__SvelteComponent_;
