<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Popover from '../../components/Popover.svelte';
  import type { OpenUIPopoverPropsSchema } from '../schemas.js';

  let { props, renderNode }: ComponentRenderProps<typeof OpenUIPopoverPropsSchema> = $props();
</script>

<Popover
  open={props.open ?? false}
  triggerLabel={props.triggerLabel}
  side={props.side}
  align={props.align}
>
  {#if props.children}
    {@render renderNode(props.children)}
  {/if}
</Popover>
