<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Stack from '../../components/Stack.svelte';
  import type { OpenUIStackPropsSchema } from '../schemas.js';

  let { props, renderNode }: ComponentRenderProps<typeof OpenUIStackPropsSchema> = $props();
</script>

<Stack
  direction={props.direction}
  gap={props.gap}
  align={props.align}
  justify={props.justify}
  as={props.as}
>
  {#if props.children}
    {@render renderNode(props.children)}
  {/if}
</Stack>
