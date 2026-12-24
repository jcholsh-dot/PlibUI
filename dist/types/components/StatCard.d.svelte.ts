import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children' | 'title'> {
    label: string;
    value: string | number;
    delta?: string;
    trend?: 'up' | 'down' | 'flat';
    hint?: string;
    icon?: Snippet;
    class?: string;
}
declare const StatCard: import("svelte").Component<Props, {}, "">;
type StatCard = ReturnType<typeof StatCard>;
export default StatCard;
