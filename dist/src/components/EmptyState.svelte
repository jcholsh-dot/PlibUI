<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn } from '../utils/cn.js';

  type OwnProps = {
    title: string;
    description?: string;
    icon?: Snippet;
    actions?: Snippet;
    children?: Snippet;
    class?: string;
  };

  type Props = OwnProps & Omit<HTMLAttributes<HTMLDivElement>, keyof OwnProps>;

  let {
    title,
    description,
    icon,
    actions,
    children,
    class: className,
    ...rest
  }: Props = $props();
</script>

<div {...rest} class={cn('ui-empty', className)}>
  {#if icon}
    <div class="ui-empty__icon" aria-hidden="true">{@render icon()}</div>
  {/if}
  <h3 class="ui-empty__title">{title}</h3>
  {#if description}
    <p class="ui-empty__description">{description}</p>
  {/if}
  {#if children}
    {@render children()}
  {/if}
  {#if actions}
    <div class="ui-empty__actions">{@render actions()}</div>
  {/if}
</div>
