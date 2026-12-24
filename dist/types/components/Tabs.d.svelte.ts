import { type TabsRootProps } from 'bits-ui';
import type { Snippet } from 'svelte';
import type { TabItem } from '../schemas/tabs.js';
type OwnProps = {
    value?: string;
    tabs: TabItem[];
    ariaLabel?: string;
    onchange?: (value: string) => void;
    panel?: Snippet<[TabItem]>;
    class?: string;
};
type Props = OwnProps & Omit<TabsRootProps, keyof OwnProps | 'children' | 'child' | 'onValueChange' | 'ref'>;
declare const Tabs__SvelteComponent_: import("svelte").Component<Props, {}, "value">;
type Tabs__SvelteComponent_ = ReturnType<typeof Tabs__SvelteComponent_>;
export default Tabs__SvelteComponent_;
