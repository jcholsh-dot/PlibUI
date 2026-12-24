import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { Gap } from '../schemas/common.js';
interface Props extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
    direction?: 'column' | 'row' | 'row-nowrap';
    gap?: Gap;
    align?: 'start' | 'center' | 'end' | 'stretch';
    justify?: 'start' | 'center' | 'end' | 'between';
    as?: 'div' | 'section' | 'article' | 'nav' | 'header' | 'footer' | 'main';
    class?: string;
    children?: Snippet;
}
declare const Stack: import("svelte").Component<Props, {}, "">;
type Stack = ReturnType<typeof Stack>;
export default Stack;
