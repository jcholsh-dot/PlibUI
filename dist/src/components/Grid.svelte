<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { Gap } from '../schemas/common.js';
  import { cn } from '../utils/cn.js';

  interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
    cols?: number;
    tabletCols?: number;
    mobileCols?: number;
    gap?: Gap;
    class?: string;
    children?: Snippet;
  }

  let {
    cols = 2,
    tabletCols,
    mobileCols = 1,
    gap = 4,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const classes = $derived(cn('ui-grid', `ui-gap-${gap}`, className));
</script>

<div
  class={classes}
  style:--ui-grid-cols={cols}
  style:--ui-grid-cols-tablet={tabletCols ?? cols}
  style:--ui-grid-cols-mobile={mobileCols}
  {...rest}
>
  {@render children?.()}
</div>
