<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Alert from '../../components/Alert.svelte';
  import type { OpenUIAlertPropsSchema } from '../schemas.js';

  let { props, renderNode }: ComponentRenderProps<typeof OpenUIAlertPropsSchema> = $props();
</script>

{#if props.children?.length}
  <Alert
    tone={props.tone}
    title={props.title}
    description={props.description}
    dismissible={props.dismissible}
  >
    {@render renderNode(props.children)}
  </Alert>
{:else}
  <Alert
    tone={props.tone}
    title={props.title}
    description={props.description}
    dismissible={props.dismissible}
  />
{/if}
