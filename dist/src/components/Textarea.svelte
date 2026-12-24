<script lang="ts">
  import type { HTMLTextareaAttributes } from 'svelte/elements';
  import { cn, createId } from '../utils/cn.js';

  interface Props extends Omit<HTMLTextareaAttributes, 'value'> {
    value?: string;
    label?: string;
    hint?: string;
    error?: string;
    required?: boolean;
    rows?: number;
    id?: string;
    class?: string;
  }

  let {
    value = $bindable(''),
    label,
    hint,
    error,
    required = false,
    rows = 4,
    id,
    class: className,
    'aria-describedby': ariaDescribedByProp,
    'aria-invalid': ariaInvalidProp,
    ...rest
  }: Props = $props();

  const generatedId = createId('ui-textarea');
  const textareaId = $derived(id ?? generatedId);
  const hasField = $derived(Boolean(label || hint || error));
  const hintId = $derived(hint ? `${textareaId}-hint` : undefined);
  const errorId = $derived(error ? `${textareaId}-error` : undefined);
  const describedBy = $derived(
    [ariaDescribedByProp, hintId, errorId].filter(Boolean).join(' ') || undefined
  );
  const invalid = $derived(error ? ('true' as const) : ariaInvalidProp);
</script>

{#snippet textareaControl()}
  <textarea
    bind:value
    id={textareaId}
    class={cn('ui-textarea', className)}
    {rows}
    {required}
    aria-describedby={describedBy}
    aria-invalid={invalid}
    {...rest}
  ></textarea>
{/snippet}

{#if hasField}
  <div class="ui-field">
    {#if label}
      <label class="ui-field__label" for={textareaId}>
        {label}
        {#if required}
          <span class="ui-field__required" aria-hidden="true">*</span>
        {/if}
      </label>
    {/if}
    {@render textareaControl()}
    {#if hint}
      <p class="ui-field__hint" id={hintId}>{hint}</p>
    {/if}
    {#if error}
      <p class="ui-field__error" id={errorId} role="alert">{error}</p>
    {/if}
  </div>
{:else}
  {@render textareaControl()}
{/if}
