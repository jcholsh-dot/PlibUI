<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { Gap } from '../schemas/common.js';
  import { cn } from '../utils/cn.js';

  interface Props extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
    direction?: 'column' | 'row' | 'row-nowrap';
    gap?: Gap;
    align?: 'start' | 'center' | 'end' | 'stretch';
    justify?: 'start' | 'center' | 'end' | 'between';
    as?: 'div' | 'section' | 'article' | 'nav' | 'header' | 'footer' | 'main';
    class?: string;
    children?: Snippet;
  }

  let {
    direction = 'column',
    gap = 4,
    align,
    justify,
    as = 'div',
    class: className,
    children,
    ...rest
  }: Props = $props();

  const classes = $derived(
    cn(
      'ui-stack',
      direction === 'row' && 'ui-stack--row',
      direction === 'row-nowrap' && 'ui-stack--row-nowrap',
      align && `ui-stack--align-${align}`,
      justify && `ui-stack--justify-${justify}`,
      `ui-gap-${gap}`,
      className
    )
  );
</script>

<svelte:element this={as} class={classes} {...rest}>
  {@render children?.()}
</svelte:element>
