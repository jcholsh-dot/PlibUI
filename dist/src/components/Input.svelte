<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { cn, createId } from '../utils/cn.js';

  interface Props extends Omit<HTMLInputAttributes, 'value'> {
    value?: string;
    label?: string;
    hint?: string;
    error?: string;
    required?: boolean;
    id?: string;
    class?: string;
  }

  let {
    value = $bindable(''),
    label,
    hint,
    error,
    required = false,
    id,
    class: className,
    'aria-describedby': ariaDescribedByProp,
    'aria-invalid': ariaInvalidProp,
    ...rest
  }: Props = $props();

  const generatedId = createId('ui-input');
  const inputId = $derived(id ?? generatedId);
  const hasField = $derived(Boolean(label || hint || error));
  const hintId = $derived(hint ? `${inputId}-hint` : undefined);
  const errorId = $derived(error ? `${inputId}-error` : undefined);
  const describedBy = $derived(
    [ariaDescribedByProp, hintId, errorId].filter(Boolean).join(' ') || undefined
  );
  const invalid = $derived(error ? ('true' as const) : ariaInvalidProp);
</script>

{#snippet inputControl()}
  <input
    bind:value
    id={inputId}
    class={cn('ui-input', className)}
    {required}
    aria-describedby={describedBy}
    aria-invalid={invalid}
    {...rest}
  />
{/snippet}

{#if hasField}
  <div class="ui-field">
    {#if label}
      <label class="ui-field__label" for={inputId}>
        {label}
        {#if required}
          <span class="ui-field__required" aria-hidden="true">*</span>
        {/if}
      </label>
    {/if}
    {@render inputControl()}
    {#if hint}
      <p class="ui-field__hint" id={hintId}>{hint}</p>
    {/if}
    {#if error}
      <p class="ui-field__error" id={errorId} role="alert">{error}</p>
    {/if}
  </div>
{:else}
  {@render inputControl()}
{/if}
