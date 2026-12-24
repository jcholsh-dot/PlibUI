import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { Tone } from '../schemas/common.js';
type OwnProps = {
    label?: string;
    tone?: Tone;
    pill?: boolean;
    outline?: boolean;
    dot?: boolean;
    children?: Snippet;
    class?: string;
};
type Props = OwnProps & Omit<HTMLAttributes<HTMLSpanElement>, keyof OwnProps>;
declare const Badge: import("svelte").Component<Props, {}, "">;
type Badge = ReturnType<typeof Badge>;
export default Badge;
