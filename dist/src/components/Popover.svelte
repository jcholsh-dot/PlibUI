<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { Popover } from 'bits-ui';
  import type { PopoverAlign, PopoverSide } from '../schemas/popover.js';
  import { cn } from '../utils/cn.js';

  type OwnProps = {
    open?: boolean;
    triggerLabel?: string;
    side?: PopoverSide;
    align?: PopoverAlign;
    sideOffset?: number;
    onopenchange?: (open: boolean) => void;
    trigger?: Snippet;
    children?: Snippet;
    class?: string;
    id?: string;
  };

  type Props = OwnProps & Omit<HTMLAttributes<HTMLDivElement>, keyof OwnProps | 'style' | 'dir'>;

  let {
    open = $bindable(false),
    triggerLabel,
    side = 'bottom',
    align = 'center',
    sideOffset = 8,
    onopenchange,
    trigger,
    children,
    class: className,
    'aria-label': ariaLabelProp,
    ...rest
  }: Props = $props();

  const contentClass = $derived(cn('ui-popover', className));
  const resolvedAriaLabel = $derived(
    ariaLabelProp ?? (rest['aria-labelledby'] ? undefined : (triggerLabel ?? 'Details'))
  );
</script>

<Popover.Root bind:open onOpenChange={onopenchange}>
  {#if trigger || triggerLabel}
    <Popover.Trigger class="ui-btn ui-btn--secondary ui-btn--md">
      {#if trigger}
        {@render trigger()}
      {:else}
        {triggerLabel}
      {/if}
    </Popover.Trigger>
  {/if}
  <Popover.Portal>
    <Popover.Content
      {side}
      {align}
      {sideOffset}
      class={contentClass}
      aria-label={resolvedAriaLabel}
      {...rest}
    >
      {@render children?.()}
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>
