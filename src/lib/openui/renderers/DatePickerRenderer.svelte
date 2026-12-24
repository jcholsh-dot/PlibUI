<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import DatePicker from '../../components/DatePicker.svelte';
  import type { OpenUIDatePickerPropsSchema } from '../schemas.js';

  let { props }: ComponentRenderProps<typeof OpenUIDatePickerPropsSchema> = $props();
</script>

<DatePicker
  label={props.label}
  value={props.value}
  minValue={props.minValue}
  maxValue={props.maxValue}
  disabled={props.disabled}
  required={props.required}
  hint={props.hint}
  error={props.error}
  name={props.name}
  locale={props.locale}
/>
