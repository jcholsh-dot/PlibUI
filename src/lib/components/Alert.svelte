<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { AlertTone } from '../schemas/common.js';
  import { cn } from '../utils/cn.js';

  type OwnProps = {
    tone?: AlertTone;
    title?: string;
    description?: string;
    dismissible?: boolean;
    ondismiss?: () => void;
    icon?: Snippet;
    children?: Snippet;
    class?: string;
  };

  type Props = OwnProps & Omit<HTMLAttributes<HTMLDivElement>, keyof OwnProps>;

  let {
    tone = 'info',
    title,
    description,
    dismissible = false,
    ondismiss,
    icon,
    children,
    class: className,
    ...rest
  }: Props = $props();

  let dismissed = $state(false);

  const role = $derived(tone === 'danger' || tone === 'warning' ? 'alert' : 'status');
  const classes = $derived(cn('ui-alert', `ui-alert--${tone}`, className));

  function handleDismiss() {
    dismissed = true;
    ondismiss?.();
  }
</script>

{#if !dismissed}
  <div {...rest} {role} class={classes}>
    {#if icon}
      <span class="ui-alert__icon" aria-hidden="true">{@render icon()}</span>
    {/if}
    <div class="ui-alert__content">
      {#if title}
        <p class="ui-alert__title">{title}</p>
      {/if}
      {#if children}
        <div class="ui-alert__description">{@render children()}</div>
      {:else if description}
        <p class="ui-alert__description">{description}</p>
      {/if}
    </div>
    {#if dismissible}
      <button
        type="button"
        class="ui-alert__dismiss"
        aria-label="Dismiss notification"
        onclick={handleDismiss}
      >
        ×
      </button>
    {/if}
  </div>
{/if}
