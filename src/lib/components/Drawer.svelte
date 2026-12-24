<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { Dialog } from 'bits-ui';
  import type { DrawerSide } from '../schemas/drawer.js';
  import { cn } from '../utils/cn.js';

  type OwnProps = {
    open?: boolean;
    title: string;
    description?: string;
    side?: DrawerSide;
    closeLabel?: string;
    onopenchange?: (open: boolean) => void;
    trigger?: Snippet;
    footer?: Snippet;
    children?: Snippet;
    class?: string;
    id?: string;
  };

  type Props = OwnProps & Omit<HTMLAttributes<HTMLDivElement>, keyof OwnProps | 'style'>;

  let {
    open = $bindable(false),
    title,
    description,
    side = 'right',
    closeLabel = 'Close drawer',
    onopenchange,
    trigger,
    footer,
    children,
    class: className,
    ...rest
  }: Props = $props();

  const contentClass = $derived(cn('ui-drawer', `ui-drawer--${side}`, className));
</script>

<Dialog.Root bind:open onOpenChange={onopenchange}>
  {#if trigger}
    <Dialog.Trigger>
      {@render trigger()}
    </Dialog.Trigger>
  {/if}
  <Dialog.Portal>
    <Dialog.Overlay class="ui-overlay" />
    <Dialog.Content class={contentClass} {...rest}>
      <div class="ui-dialog__header">
        <div>
          <Dialog.Title class="ui-dialog__title">{title}</Dialog.Title>
          {#if description}
            <Dialog.Description class="ui-dialog__description">{description}</Dialog.Description>
          {/if}
        </div>
        <Dialog.Close class="ui-dialog__close" aria-label={closeLabel}>×</Dialog.Close>
      </div>
      <div class="ui-dialog__body">
        {@render children?.()}
      </div>
      {#if footer}
        <div class="ui-dialog__footer">
          {@render footer()}
        </div>
      {/if}
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
