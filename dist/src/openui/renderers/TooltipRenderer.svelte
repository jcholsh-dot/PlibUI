<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Tooltip from '../../components/Tooltip.svelte';
  import type { OpenUITooltipPropsSchema } from '../schemas.js';

  let { props, renderNode }: ComponentRenderProps<typeof OpenUITooltipPropsSchema> = $props();
</script>

<Tooltip
  content={props.content ?? ''}
  triggerLabel={props.triggerLabel}
  side={props.side}
  delayDuration={props.delayDuration}
>
  {#if props.children}
    {@render renderNode(props.children)}
  {/if}
</Tooltip>
