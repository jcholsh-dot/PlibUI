<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Field from '../../components/Field.svelte';
  import type { OpenUIFieldPropsSchema } from '../schemas.js';

  let { props, renderNode }: ComponentRenderProps<typeof OpenUIFieldPropsSchema> = $props();
</script>

<Field
  label={props.label ?? ''}
  hint={props.hint}
  error={props.error}
  required={props.required}
  forId={props.forId}
>
  {#if props.children}
    {@render renderNode(props.children)}
  {/if}
</Field>
