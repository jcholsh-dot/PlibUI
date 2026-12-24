<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Button from '../../components/Button.svelte';
  import type { OpenUIButtonPropsSchema } from '../schemas.js';

  let { props }: ComponentRenderProps<typeof OpenUIButtonPropsSchema> = $props();
</script>

<Button
  label={props.label}
  variant={props.variant}
  size={props.size}
  type={props.type}
  href={props.href ?? undefined}
  disabled={props.disabled}
  loading={props.loading}
  pill={props.pill}
  fullWidth={props.fullWidth}
/>
