<script lang="ts">
  import { Tabs, type TabsRootProps } from 'bits-ui';
  import type { Snippet } from 'svelte';
  import type { TabItem } from '../schemas/tabs.js';
  import { cn } from '../utils/cn.js';

  type OwnProps = {
    value?: string;
    tabs: TabItem[];
    ariaLabel?: string;
    onchange?: (value: string) => void;
    panel?: Snippet<[TabItem]>;
    class?: string;
  };

  type Props = OwnProps &
    Omit<TabsRootProps, keyof OwnProps | 'children' | 'child' | 'onValueChange' | 'ref'>;

  let {
    value = $bindable<string | undefined>(undefined),
    tabs,
    ariaLabel,
    onchange,
    panel,
    class: className,
    ...rest
  }: Props = $props();

  const activeValue = $derived(value ?? tabs[0]?.value ?? '');

  function handleValueChange(next: string) {
    value = next;
    onchange?.(next);
  }
</script>

<Tabs.Root
  value={activeValue}
  onValueChange={handleValueChange}
  class={cn('ui-tabs', className)}
  {...rest}
>
  <Tabs.List class="ui-tabs__list" aria-label={ariaLabel}>
    {#each tabs as tab (tab.value)}
      <Tabs.Trigger class="ui-tabs__trigger" value={tab.value} disabled={tab.disabled}>
        {tab.label}
      </Tabs.Trigger>
    {/each}
  </Tabs.List>
  {#each tabs as tab (tab.value)}
    <Tabs.Content class="ui-tabs__panel" value={tab.value}>
      {#if panel}
        {@render panel(tab)}
      {:else if tab.content}
        {tab.content}
      {/if}
    </Tabs.Content>
  {/each}
</Tabs.Root>
