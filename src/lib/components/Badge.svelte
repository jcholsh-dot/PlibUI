<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { Tone } from '../schemas/common.js';
  import { cn } from '../utils/cn.js';

  type OwnProps = {
    label?: string;
    tone?: Tone;
    pill?: boolean;
    outline?: boolean;
    dot?: boolean;
    children?: Snippet;
    class?: string;
  };

  type Props = OwnProps & Omit<HTMLAttributes<HTMLSpanElement>, keyof OwnProps>;

  let {
    label,
    tone = 'neutral',
    pill = false,
    outline = false,
    dot = false,
    children,
    class: className,
    ...rest
  }: Props = $props();

  const classes = $derived(
    cn(
      'ui-badge',
      outline ? 'ui-badge--outline' : `ui-badge--${tone}`,
      pill && 'ui-badge--pill',
      className
    )
  );
</script>

<span {...rest} class={classes}>
  {#if dot}
    <span class="ui-badge__dot" aria-hidden="true"></span>
  {/if}
  {#if children}
    {@render children()}
  {:else if label}
    {label}
  {/if}
</span>
