import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLAttributes, HTMLButtonAttributes } from 'svelte/elements';
import type { ButtonProps } from '../schemas/button.js';
type OwnProps = ButtonProps & {
    children?: Snippet;
    class?: string;
    target?: HTMLAnchorAttributes['target'];
    rel?: HTMLAnchorAttributes['rel'];
    download?: HTMLAnchorAttributes['download'];
    name?: HTMLButtonAttributes['name'];
    value?: HTMLButtonAttributes['value'];
    form?: HTMLButtonAttributes['form'];
};
type Props = OwnProps & Omit<HTMLAttributes<HTMLElement>, keyof OwnProps>;
declare const Button: import("svelte").Component<Props, {}, "">;
type Button = ReturnType<typeof Button>;
export default Button;
