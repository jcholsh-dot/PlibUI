<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Grid from '../../components/Grid.svelte';
  import type { OpenUIGridPropsSchema } from '../schemas.js';

  let { props, renderNode }: ComponentRenderProps<typeof OpenUIGridPropsSchema> = $props();
</script>

<Grid
  cols={props.cols}
  tabletCols={props.tabletCols}
  mobileCols={props.mobileCols}
  gap={props.gap}
>
  {#if props.children}
    {@render renderNode(props.children)}
  {/if}
</Grid>
