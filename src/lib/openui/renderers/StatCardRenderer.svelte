<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import StatCard from '../../components/StatCard.svelte';
  import type { OpenUIStatCardPropsSchema } from '../schemas.js';

  let { props }: ComponentRenderProps<typeof OpenUIStatCardPropsSchema> = $props();
</script>

<StatCard
  label={props.label ?? ''}
  value={props.value ?? ''}
  delta={props.delta}
  trend={props.trend}
  hint={props.hint}
/>
