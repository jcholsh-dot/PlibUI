<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Card from '../../components/Card.svelte';
  import type { OpenUICardPropsSchema } from '../schemas.js';

  let { props, renderNode }: ComponentRenderProps<typeof OpenUICardPropsSchema> = $props();
</script>

<Card
  title={props.title}
  description={props.description}
  variant={props.variant}
  padding={props.padding}
  interactive={props.interactive}
>
  {#if props.children}
    {@render renderNode(props.children)}
  {/if}
</Card>
