<script lang="ts">
  import type { Snippet } from 'svelte';
  import type {
    HTMLAnchorAttributes,
    HTMLAttributes,
    HTMLButtonAttributes
  } from 'svelte/elements';
  import type { ButtonProps } from '../schemas/button.js';
  import { cn } from '../utils/cn.js';

  type OwnProps = ButtonProps & {
    children?: Snippet;
    class?: string;
    target?: HTMLAnchorAttributes['target'];
    rel?: HTMLAnchorAttributes['rel'];
    download?: HTMLAnchorAttributes['download'];
    name?: HTMLButtonAttributes['name'];
    value?: HTMLButtonAttributes['value'];
    form?: HTMLButtonAttributes['form'];
  };

  type Props = OwnProps & Omit<HTMLAttributes<HTMLElement>, keyof OwnProps>;

  let {
    label,
    variant = 'primary',
    size = 'md',
    type = 'button',
    href,
    disabled = false,
    loading = false,
    pill = false,
    fullWidth = false,
    children,
    class: className,
    target,
    rel,
    download,
    name,
    value,
    form,
    onclick,
    tabindex,
    ...rest
  }: Props = $props();

  const isDisabled = $derived(disabled || loading);
  const classes = $derived(
    cn(
      'ui-btn',
      `ui-btn--${variant}`,
      `ui-btn--${size}`,
      pill && 'ui-btn--pill',
      fullWidth && 'ui-btn--full',
      className
    )
  );

  function handleLinkClick(
    event: MouseEvent & { currentTarget: EventTarget & HTMLAnchorElement }
  ) {
    if (isDisabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onclick?.(event);
  }

  function handleButtonClick(
    event: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement }
  ) {
    if (isDisabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onclick?.(event);
  }
</script>

{#if href !== undefined}
  <a
    {...rest}
    class={classes}
    href={isDisabled ? undefined : href}
    role={isDisabled ? 'link' : rest.role}
    aria-disabled={isDisabled ? 'true' : undefined}
    aria-busy={loading || undefined}
    tabindex={isDisabled ? -1 : tabindex}
    {target}
    {rel}
    {download}
    onclick={handleLinkClick}
  >
    {#if loading}
      <span class="ui-btn__spinner" aria-hidden="true"></span>
    {/if}
    {#if children}
      {@render children()}
    {:else if label}
      {label}
    {/if}
  </a>
{:else}
  <button
    {...rest}
    class={classes}
    {type}
    disabled={isDisabled}
    aria-busy={loading || undefined}
    {tabindex}
    {name}
    {value}
    {form}
    onclick={handleButtonClick}
  >
    {#if loading}
      <span class="ui-btn__spinner" aria-hidden="true"></span>
    {/if}
    {#if children}
      {@render children()}
    {:else if label}
      {label}
    {/if}
  </button>
{/if}
