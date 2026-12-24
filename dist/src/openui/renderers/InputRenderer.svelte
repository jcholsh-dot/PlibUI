<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Input from '../../components/Input.svelte';
  import type { OpenUIInputPropsSchema } from '../schemas.js';

  let { props }: ComponentRenderProps<typeof OpenUIInputPropsSchema> = $props();
</script>

<Input
  label={props.label}
  type={props.type}
  name={props.name}
  value={props.value ?? ''}
  placeholder={props.placeholder}
  hint={props.hint}
  error={props.error}
  required={props.required}
  disabled={props.disabled}
  readonly={props.readonly}
/>
