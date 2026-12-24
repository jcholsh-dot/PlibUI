<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, createId } from '../utils/cn.js';

  interface FieldControlContext {
    id: string;
    describedBy: string | undefined;
    invalid: boolean;
  }

  interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    label: string;
    hint?: string;
    error?: string;
    required?: boolean;
    forId?: string;
    class?: string;
    children?: Snippet<[FieldControlContext]>;
  }

  let {
    label,
    hint,
    error,
    required = false,
    forId,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const generatedId = createId('ui-field');
  const controlId = $derived(forId ?? generatedId);
  const hintId = $derived(hint ? `${controlId}-hint` : undefined);
  const errorId = $derived(error ? `${controlId}-error` : undefined);
  const describedBy = $derived([hintId, errorId].filter(Boolean).join(' ') || undefined);
  const invalid = $derived(Boolean(error));
</script>

<div class={cn('ui-field', className)} {...rest}>
  <label class="ui-field__label" for={controlId}>
    {label}
    {#if required}
      <span class="ui-field__required" aria-hidden="true">*</span>
    {/if}
  </label>
  {@render children?.({ id: controlId, describedBy, invalid })}
  {#if hint}
    <p class="ui-field__hint" id={hintId}>{hint}</p>
  {/if}
  {#if error}
    <p class="ui-field__error" id={errorId} role="alert">{error}</p>
  {/if}
</div>
