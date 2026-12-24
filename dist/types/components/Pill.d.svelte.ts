import type { ComponentProps } from 'svelte';
import Badge from './Badge.svelte';
type Props = Omit<ComponentProps<typeof Badge>, 'pill'>;
declare const Pill: import("svelte").Component<Props, {}, "">;
type Pill = ReturnType<typeof Pill>;
export default Pill;
