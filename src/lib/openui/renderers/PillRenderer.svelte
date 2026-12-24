<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Pill from '../../components/Pill.svelte';
  import type { OpenUIPillPropsSchema } from '../schemas.js';

  let { props }: ComponentRenderProps<typeof OpenUIPillPropsSchema> = $props();
</script>

<Pill
  label={props.label ?? ''}
  tone={props.tone}
  outline={props.outline}
  dot={props.dot}
/>
