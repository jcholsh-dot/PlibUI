<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import EmptyState from '../../components/EmptyState.svelte';
  import type { OpenUIEmptyStatePropsSchema } from '../schemas.js';

  let { props, renderNode }: ComponentRenderProps<typeof OpenUIEmptyStatePropsSchema> = $props();
</script>

<EmptyState title={props.title ?? ''} description={props.description}>
  {#if props.children}
    {@render renderNode(props.children)}
  {/if}
</EmptyState>
