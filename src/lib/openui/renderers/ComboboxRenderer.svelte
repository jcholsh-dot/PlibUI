<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Combobox from '../../components/Combobox.svelte';
  import type { OpenUIComboboxPropsSchema } from '../schemas.js';

  let { props }: ComponentRenderProps<typeof OpenUIComboboxPropsSchema> = $props();
</script>

<Combobox
  label={props.label}
  placeholder={props.placeholder}
  value={props.value}
  options={props.options ?? []}
  emptyText={props.emptyText}
  disabled={props.disabled}
  error={props.error}
  hint={props.hint}
  name={props.name}
/>
