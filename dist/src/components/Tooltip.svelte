<script lang="ts">
  import { Tooltip, type TooltipTriggerProps } from 'bits-ui';
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn.js';

  type TooltipSide = 'top' | 'right' | 'bottom' | 'left';

  type OwnProps = {
    content: string;
    triggerLabel?: string;
    side?: TooltipSide;
    delayDuration?: number;
    open?: boolean;
    children?: Snippet;
    class?: string;
  };

  type Props = OwnProps &
    Omit<TooltipTriggerProps, keyof OwnProps | 'child' | 'children' | 'ref'>;

  let {
    content,
    triggerLabel,
    side = 'top',
    delayDuration = 200,
    open = $bindable(false),
    children,
    class: className,
    ...rest
  }: Props = $props();
</script>

<Tooltip.Provider {delayDuration}>
  <Tooltip.Root bind:open>
    <Tooltip.Trigger
      type="button"
      class={cn('ui-btn ui-btn--ghost ui-btn--sm', className)}
      {...rest}
    >
      {#if children}
        {@render children()}
      {:else if triggerLabel}
        {triggerLabel}
      {/if}
    </Tooltip.Trigger>
    <Tooltip.Portal>
      <Tooltip.Content role="tooltip" {side} sideOffset={6} class="ui-tooltip">
        {content}
      </Tooltip.Content>
    </Tooltip.Portal>
  </Tooltip.Root>
</Tooltip.Provider>
