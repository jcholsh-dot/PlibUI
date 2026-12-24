import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
type OwnProps = {
    title: string;
    description?: string;
    icon?: Snippet;
    actions?: Snippet;
    children?: Snippet;
    class?: string;
};
type Props = OwnProps & Omit<HTMLAttributes<HTMLDivElement>, keyof OwnProps>;
declare const EmptyState: import("svelte").Component<Props, {}, "">;
type EmptyState = ReturnType<typeof EmptyState>;
export default EmptyState;
