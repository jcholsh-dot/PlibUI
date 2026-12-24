import type { HTMLAttributes } from 'svelte/elements';
import type { ToastItem } from '../schemas/toast.js';
type OwnProps = {
    toasts: ToastItem[];
    ariaLabel?: string;
    ondismiss?: (id: string) => void;
    class?: string;
};
type Props = OwnProps & Omit<HTMLAttributes<HTMLDivElement>, keyof OwnProps | 'children'>;
declare const Toast: import("svelte").Component<Props, {}, "">;
type Toast = ReturnType<typeof Toast>;
export default Toast;
