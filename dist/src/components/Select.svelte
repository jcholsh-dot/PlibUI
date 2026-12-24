<script lang="ts">
  import { Select } from 'bits-ui';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import type { SelectOption } from '../schemas/select.js';
  import { cn, createId } from '../utils/cn.js';

  interface Props extends Omit<HTMLButtonAttributes, 'value' | 'onchange'> {
    value?: string | undefined;
    options: SelectOption[];
    label?: string;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    name?: string;
    hint?: string;
    error?: string;
    id?: string;
    onchange?: (value: string) => void;
    class?: string;
  }

  let {
    value = $bindable<string | undefined>(undefined),
    options,
    label,
    placeholder = 'Select an option',
    disabled = false,
    required = false,
    name,
    hint,
    error,
    id,
    onchange,
    class: className,
    'aria-describedby': ariaDescribedByProp,
    'aria-invalid': ariaInvalidProp,
    ...rest
  }: Props = $props();

  const generatedId = createId('ui-select');
  const triggerId = $derived(id ?? generatedId);
  const hasField = $derived(Boolean(label || hint || error));
  const hintId = $derived(hint ? `${triggerId}-hint` : undefined);
  const errorId = $derived(error ? `${triggerId}-error` : undefined);
  const describedBy = $derived(
    [ariaDescribedByProp, hintId, errorId].filter(Boolean).join(' ') || undefined
  );
  const invalid = $derived(error ? ('true' as const) : ariaInvalidProp);
  const selectedLabel = $derived(
    value ? options.find((option) => option.value === value)?.label : undefined
  );

  function handleValueChange(nextValue: string): void {
    value = nextValue || undefined;
    onchange?.(nextValue);
  }
</script>

{#snippet selectControl()}
  <Select.Root
    type="single"
    value={value ?? ''}
    onValueChange={handleValueChange}
    items={options}
    {disabled}
    {required}
    {name}
  >
    <Select.Trigger
      id={triggerId}
      class={cn('ui-select-trigger', className)}
      aria-describedby={describedBy}
      aria-invalid={invalid}
      aria-required={required ? 'true' : undefined}
      {...rest}
    >
      <span class="ui-select-trigger__value">{selectedLabel ?? placeholder}</span>
      <span aria-hidden="true">▾</span>
    </Select.Trigger>
    <Select.Portal>
      <Select.Content class="ui-select-content" sideOffset={6}>
        <Select.Viewport>
          {#each options as option (option.value)}
            <Select.Item
              class="ui-select-item"
              value={option.value}
              label={option.label}
              disabled={option.disabled}
            >
              {option.label}
            </Select.Item>
          {/each}
        </Select.Viewport>
      </Select.Content>
    </Select.Portal>
  </Select.Root>
{/snippet}

{#if hasField}
  <div class="ui-field">
    {#if label}
      <label class="ui-field__label" for={triggerId}>
        {label}
        {#if required}
          <span class="ui-field__required" aria-hidden="true">*</span>
        {/if}
      </label>
    {/if}
    {@render selectControl()}
    {#if hint}
      <p class="ui-field__hint" id={hintId}>{hint}</p>
    {/if}
    {#if error}
      <p class="ui-field__error" id={errorId} role="alert">{error}</p>
    {/if}
  </div>
{:else}
  {@render selectControl()}
{/if}
