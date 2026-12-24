<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Modal from '../../components/Modal.svelte';
  import type { OpenUIModalPropsSchema } from '../schemas.js';

  let { props, renderNode }: ComponentRenderProps<typeof OpenUIModalPropsSchema> = $props();
</script>

<Modal
  open={props.open ?? false}
  title={props.title ?? ''}
  description={props.description}
  size={props.size}
  closeLabel={props.closeLabel}
>
  {#if props.children}
    {@render renderNode(props.children)}
  {/if}
</Modal>
