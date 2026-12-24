<script lang="ts">
  import { DropdownMenu, type DropdownMenuTriggerProps } from 'bits-ui';
  import type { Snippet } from 'svelte';
  import type { DropdownMenuItem } from '../schemas/dropdown-menu.js';
  import { cn } from '../utils/cn.js';

  type OwnProps = {
    open?: boolean;
    triggerLabel: string;
    items: DropdownMenuItem[];
    side?: 'top' | 'right' | 'bottom' | 'left';
    align?: 'start' | 'center' | 'end';
    onselect?: (item: DropdownMenuItem) => void;
    trigger?: Snippet;
    class?: string;
  };

  type Props = OwnProps &
    Omit<DropdownMenuTriggerProps, keyof OwnProps | 'child' | 'children' | 'ref' | 'onselect'>;

  let {
    open = $bindable(false),
    triggerLabel,
    items,
    side = 'bottom',
    align = 'start',
    onselect,
    trigger,
    class: className,
    ...rest
  }: Props = $props();
</script>

<DropdownMenu.Root bind:open>
  <DropdownMenu.Trigger class="ui-btn ui-btn--secondary ui-btn--md" {...rest}>
    {#if trigger}
      {@render trigger()}
    {:else}
      {triggerLabel}
    {/if}
  </DropdownMenu.Trigger>
  <DropdownMenu.Portal>
    <DropdownMenu.Content {side} {align} sideOffset={6} class={cn('ui-menu', className)}>
      {#each items as item (item.id)}
        {#if item.separator}
          <DropdownMenu.Separator class="ui-menu__separator" />
        {:else}
          <DropdownMenu.Item
            class={cn('ui-menu__item', item.danger && 'ui-menu__item--danger')}
            disabled={item.disabled}
            onSelect={() => onselect?.(item)}
          >
            {item.label}
          </DropdownMenu.Item>
        {/if}
      {/each}
    </DropdownMenu.Content>
  </DropdownMenu.Portal>
</DropdownMenu.Root>
