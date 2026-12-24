<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Table from '../../components/Table.svelte';
  import type { OpenUITablePropsSchema } from '../schemas.js';

  let { props }: ComponentRenderProps<typeof OpenUITablePropsSchema> = $props();
</script>

<Table
  caption={props.caption}
  columns={props.columns ?? []}
  rows={props.rows ?? []}
  striped={props.striped}
  compact={props.compact}
  emptyText={props.emptyText}
/>
