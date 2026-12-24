<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn } from '../utils/cn.js';

  interface Props extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children' | 'title'> {
    title?: string;
    description?: string;
    variant?: 'default' | 'container' | 'inset' | 'flat';
    padding?: 'none' | 'sm' | 'md' | 'lg';
    interactive?: boolean;
    as?: 'div' | 'section' | 'article' | 'aside';
    header?: Snippet;
    footer?: Snippet;
    class?: string;
    children?: Snippet;
  }

  let {
    title,
    description,
    variant = 'default',
    padding,
    interactive = false,
    as,
    header,
    footer,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const tag = $derived(as ?? (title ? 'article' : 'div'));
  const classes = $derived(
    cn(
      'ui-card',
      variant !== 'default' && `ui-card--${variant}`,
      interactive && 'ui-card--interactive',
      padding && `ui-card--pad-${padding}`,
      className
    )
  );
</script>

<svelte:element this={tag} class={classes} {...rest}>
  {#if title || description || header}
    <div class="ui-card__header">
      {#if title || description}
        <div>
          {#if title}
            <h3 class="ui-card__title">{title}</h3>
          {/if}
          {#if description}
            <p class="ui-card__description">{description}</p>
          {/if}
        </div>
      {/if}
      {#if header}
        {@render header()}
      {/if}
    </div>
  {/if}
  {@render children?.()}
  {#if footer}
    <div class="ui-card__footer">
      {@render footer()}
    </div>
  {/if}
</svelte:element>
