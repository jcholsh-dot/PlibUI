<script lang="ts">
  import { parseDate, type DateValue } from '@internationalized/date';
  import { DatePicker, type DatePickerInputProps } from 'bits-ui';
  import { cn, createId } from '../utils/cn.js';

  type OwnProps = {
    label?: string;
    value?: string;
    minValue?: string;
    maxValue?: string;
    disabled?: boolean;
    required?: boolean;
    hint?: string;
    error?: string;
    name?: string;
    locale?: string;
    id?: string;
    onchange?: (iso: string | undefined) => void;
    class?: string;
  };

  type Props = OwnProps &
    Omit<DatePickerInputProps, keyof OwnProps | 'child' | 'children' | 'ref' | 'name'>;

  let {
    label,
    value = $bindable<string | undefined>(undefined),
    minValue,
    maxValue,
    disabled = false,
    required = false,
    hint,
    error,
    name,
    locale = 'en-US',
    id,
    onchange,
    class: className,
    'aria-describedby': ariaDescribedByProp,
    'aria-invalid': ariaInvalidProp,
    ...rest
  }: Props = $props();

  function parseIsoDate(iso: string | undefined): DateValue | undefined {
    if (!iso) return undefined;
    try {
      return parseDate(iso);
    } catch {
      return undefined;
    }
  }

  const generatedId = createId('ui-datepicker');
  const inputId = $derived(id ?? generatedId);
  const hintId = $derived(hint ? `${inputId}-hint` : undefined);
  const errorId = $derived(error ? `${inputId}-error` : undefined);
  const describedBy = $derived(
    [ariaDescribedByProp, hintId, errorId].filter(Boolean).join(' ') || undefined
  );
  const invalid = $derived(error ? ('true' as const) : ariaInvalidProp);
  const parsedValue = $derived(parseIsoDate(value));
  const parsedMinValue = $derived(parseIsoDate(minValue));
  const parsedMaxValue = $derived(parseIsoDate(maxValue));

  function handleValueChange(next: DateValue | undefined) {
    const iso = next ? next.toString() : undefined;
    value = iso;
    onchange?.(iso);
  }
</script>

<DatePicker.Root
  value={parsedValue}
  onValueChange={handleValueChange}
  minValue={parsedMinValue}
  maxValue={parsedMaxValue}
  {disabled}
  {required}
  {locale}
  errorMessageId={errorId}
>
  <div class="ui-field">
    {#if label}
      <DatePicker.Label class="ui-field__label">
        {label}
        {#if required}
          <span class="ui-field__required" aria-hidden="true">*</span>
        {/if}
      </DatePicker.Label>
    {/if}
    <div class={cn('ui-datepicker__field', className)}>
      <DatePicker.Input
        id={inputId}
        {name}
        class="ui-datepicker__segments"
        aria-describedby={describedBy}
        aria-invalid={invalid}
        {...rest}
      >
        {#snippet children({ segments })}
          {#each segments as segment, index (`${segment.part}-${index}`)}
            <DatePicker.Segment part={segment.part} class="ui-datepicker__segment">
              {segment.value}
            </DatePicker.Segment>
          {/each}
        {/snippet}
      </DatePicker.Input>
      <DatePicker.Trigger class="ui-datepicker__trigger" aria-label="Open calendar">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="3" width="12" height="11" rx="2" />
          <line x1="2" y1="6.5" x2="14" y2="6.5" />
          <line x1="5" y1="1.5" x2="5" y2="4" />
          <line x1="11" y1="1.5" x2="11" y2="4" />
        </svg>
      </DatePicker.Trigger>
    </div>
    {#if hint}
      <p class="ui-field__hint" id={hintId}>{hint}</p>
    {/if}
    {#if error}
      <p class="ui-field__error" id={errorId} role="alert">{error}</p>
    {/if}
  </div>

  <DatePicker.Portal>
    <DatePicker.Content
      sideOffset={6}
      class="ui-calendar-popover"
      aria-label={label ? `${label} calendar` : 'Calendar'}
    >
      <DatePicker.Calendar>
        {#snippet children({ months, weekdays })}
          <div class="ui-calendar__header">
            <DatePicker.PrevButton class="ui-calendar__nav" aria-label="Previous month">
              <span aria-hidden="true">‹</span>
            </DatePicker.PrevButton>
            <DatePicker.Heading class="ui-calendar__heading" />
            <DatePicker.NextButton class="ui-calendar__nav" aria-label="Next month">
              <span aria-hidden="true">›</span>
            </DatePicker.NextButton>
          </div>
          {#each months as month (month.value.toString())}
            <DatePicker.Grid class="ui-calendar__grid">
              <DatePicker.GridHead>
                <DatePicker.GridRow>
                  {#each weekdays as weekday, dayIdx (`${weekday}-${dayIdx}`)}
                    <DatePicker.HeadCell class="ui-calendar__head-cell">
                      {weekday}
                    </DatePicker.HeadCell>
                  {/each}
                </DatePicker.GridRow>
              </DatePicker.GridHead>
              <DatePicker.GridBody>
                {#each month.weeks as weekDates, weekIdx (weekIdx)}
                  <DatePicker.GridRow>
                    {#each weekDates as date (date.toString())}
                      <DatePicker.Cell {date} month={month.value}>
                        <DatePicker.Day class="ui-calendar__day" />
                      </DatePicker.Cell>
                    {/each}
                  </DatePicker.GridRow>
                {/each}
              </DatePicker.GridBody>
            </DatePicker.Grid>
          {/each}
        {/snippet}
      </DatePicker.Calendar>
    </DatePicker.Content>
  </DatePicker.Portal>
</DatePicker.Root>
