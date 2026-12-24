import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { AlertTone } from '../schemas/common.js';
type OwnProps = {
    tone?: AlertTone;
    title?: string;
    description?: string;
    dismissible?: boolean;
    ondismiss?: () => void;
    icon?: Snippet;
    children?: Snippet;
    class?: string;
};
type Props = OwnProps & Omit<HTMLAttributes<HTMLDivElement>, keyof OwnProps>;
declare const Alert: import("svelte").Component<Props, {}, "">;
type Alert = ReturnType<typeof Alert>;
export default Alert;
