import { type TooltipTriggerProps } from 'bits-ui';
import type { Snippet } from 'svelte';
type TooltipSide = 'top' | 'right' | 'bottom' | 'left';
type OwnProps = {
    content: string;
    triggerLabel?: string;
    side?: TooltipSide;
    delayDuration?: number;
    open?: boolean;
    children?: Snippet;
    class?: string;
};
type Props = OwnProps & Omit<TooltipTriggerProps, keyof OwnProps | 'child' | 'children' | 'ref'>;
declare const Tooltip__SvelteComponent_: import("svelte").Component<Props, {}, "open">;
type Tooltip__SvelteComponent_ = ReturnType<typeof Tooltip__SvelteComponent_>;
export default Tooltip__SvelteComponent_;
