import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { Gap } from '../schemas/common.js';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
    cols?: number;
    tabletCols?: number;
    mobileCols?: number;
    gap?: Gap;
    class?: string;
    children?: Snippet;
}
declare const Grid: import("svelte").Component<Props, {}, "">;
type Grid = ReturnType<typeof Grid>;
export default Grid;
