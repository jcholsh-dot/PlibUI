<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Textarea from '../../components/Textarea.svelte';
  import type { OpenUITextareaPropsSchema } from '../schemas.js';

  let { props }: ComponentRenderProps<typeof OpenUITextareaPropsSchema> = $props();
</script>

<Textarea
  label={props.label}
  name={props.name}
  value={props.value ?? ''}
  placeholder={props.placeholder}
  rows={props.rows}
  hint={props.hint}
  error={props.error}
  required={props.required}
  disabled={props.disabled}
  readonly={props.readonly}
/>
