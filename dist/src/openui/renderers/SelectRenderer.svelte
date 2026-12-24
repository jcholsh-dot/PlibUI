<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Select from '../../components/Select.svelte';
  import type { OpenUISelectPropsSchema } from '../schemas.js';

  let { props }: ComponentRenderProps<typeof OpenUISelectPropsSchema> = $props();
</script>

<Select
  label={props.label}
  placeholder={props.placeholder}
  value={props.value}
  options={props.options ?? []}
  disabled={props.disabled}
  required={props.required}
  name={props.name}
  error={props.error}
  hint={props.hint}
/>
