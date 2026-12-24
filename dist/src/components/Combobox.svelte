<script lang="ts">
  import { Combobox } from 'bits-ui';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import type { SelectOption } from '../schemas/select.js';
  import { cn, createId } from '../utils/cn.js';

  interface Props extends Omit<HTMLInputAttributes, 'value' | 'type' | 'onchange'> {
    value?: string | undefined;
    inputValue?: string;
    options: SelectOption[];
    label?: string;
    placeholder?: string;
    emptyText?: string;
    disabled?: boolean;
    name?: string;
    hint?: string;
    error?: string;
    id?: string;
    onchange?: (value: string) => void;
    class?: string;
  }

  let {
    value = $bindable<string | undefined>(undefined),
    inputValue = $bindable(''),
    options,
    label,
    placeholder = 'Search...',
    emptyText = 'No matching options.',
    disabled = false,
    name,
    hint,
    error,
    id,
    onchange,
    class: className,
    oninput: onInputProp,
    'aria-describedby': ariaDescribedByProp,
    'aria-invalid': ariaInvalidProp,
    ...rest
  }: Props = $props();

  const generatedId = createId('ui-combobox');
  const inputId = $derived(id ?? generatedId);
  const hasField = $derived(Boolean(label || hint || error));
  const hintId = $derived(hint ? `${inputId}-hint` : undefined);
  const errorId = $derived(error ? `${inputId}-error` : undefined);
  const describedBy = $derived(
    [ariaDescribedByProp, hintId, errorId].filter(Boolean).join(' ') || undefined
  );
  const invalid = $derived(error ? ('true' as const) : ariaInvalidProp);
  const normalizedQuery = $derived(inputValue.trim().toLowerCase());
  const filteredOptions = $derived(
    normalizedQuery.length === 0
      ? options
      : options.filter(
          (option) =>
            option.label.toLowerCase().includes(normalizedQuery) ||
            option.value.toLowerCase().includes(normalizedQuery)
        )
  );

  function handleValueChange(nextValue: string): void {
    value = nextValue || undefined;
    const matched = options.find((option) => option.value === nextValue);
    if (matched) {
      inputValue = matched.label;
    } else if (!nextValue) {
      inputValue = '';
    }
    onchange?.(nextValue);
  }

  function handleInput(
    event: Event & { currentTarget: EventTarget & HTMLInputElement }
  ): void {
    inputValue = event.currentTarget.value;
    onInputProp?.(event);
  }
</script>

{#snippet comboboxControl()}
  <Combobox.Root
    type="single"
    value={value ?? ''}
    onValueChange={handleValueChange}
    {inputValue}
    items={options}
    {disabled}
    {name}
  >
    <div class={cn('ui-combobox-wrap', className)}>
      <Combobox.Input
        id={inputId}
        class="ui-combobox-input"
        {placeholder}
        {disabled}
        aria-describedby={describedBy}
        aria-invalid={invalid}
        oninput={handleInput}
        {...rest}
      />
      <Combobox.Trigger class="ui-combobox-toggle" aria-label="Toggle options">
        <span aria-hidden="true">▾</span>
      </Combobox.Trigger>
    </div>
    <Combobox.Portal>
      <Combobox.Content class="ui-select-content" sideOffset={6}>
        {#if filteredOptions.length > 0}
          <Combobox.Viewport>
            {#each filteredOptions as option (option.value)}
              <Combobox.Item
                class="ui-select-item"
                value={option.value}
                label={option.label}
                disabled={option.disabled}
              >
                {option.label}
              </Combobox.Item>
            {/each}
          </Combobox.Viewport>
        {:else}
          <div class="ui-select-empty" role="option" aria-disabled="true" aria-selected="false">
            {emptyText}
          </div>
        {/if}
      </Combobox.Content>
    </Combobox.Portal>
  </Combobox.Root>
{/snippet}

{#if hasField}
  <div class="ui-field">
    {#if label}
      <label class="ui-field__label" for={inputId}>{label}</label>
    {/if}
    {@render comboboxControl()}
    {#if hint}
      <p class="ui-field__hint" id={hintId}>{hint}</p>
    {/if}
    {#if error}
      <p class="ui-field__error" id={errorId} role="alert">{error}</p>
    {/if}
  </div>
{:else}
  {@render comboboxControl()}
{/if}
