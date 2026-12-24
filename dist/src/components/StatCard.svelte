<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import Card from './Card.svelte';
  import { cn } from '../utils/cn.js';

  interface Props extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children' | 'title'> {
    label: string;
    value: string | number;
    delta?: string;
    trend?: 'up' | 'down' | 'flat';
    hint?: string;
    icon?: Snippet;
    class?: string;
  }

  let {
    label,
    value,
    delta,
    trend,
    hint,
    icon,
    class: className,
    ...rest
  }: Props = $props();
</script>

<Card class={cn('ui-stat-card', className)} {...rest}>
  <div class="ui-stat-card__top">
    <span class="ui-stat-card__label">{label}</span>
    {#if icon}
      {@render icon()}
    {/if}
  </div>
  <div class="ui-stat-card__value">{value}</div>
  {#if delta || hint}
    <div class="ui-stat-card__meta">
      {#if delta}
        <span class={trend ? `ui-stat-card__trend--${trend}` : undefined}>{delta}</span>
      {/if}
      {#if hint}
        <span>{hint}</span>
      {/if}
    </div>
  {/if}
</Card>
