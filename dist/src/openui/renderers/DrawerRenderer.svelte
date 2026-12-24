<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Drawer from '../../components/Drawer.svelte';
  import type { OpenUIDrawerPropsSchema } from '../schemas.js';

  let { props, renderNode }: ComponentRenderProps<typeof OpenUIDrawerPropsSchema> = $props();
</script>

<Drawer
  open={props.open ?? false}
  title={props.title ?? ''}
  description={props.description}
  side={props.side}
  closeLabel={props.closeLabel}
>
  {#if props.children}
    {@render renderNode(props.children)}
  {/if}
</Drawer>
