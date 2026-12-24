<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import DropdownMenu from '../../components/DropdownMenu.svelte';
  import type { OpenUIDropdownMenuPropsSchema } from '../schemas.js';

  let { props }: ComponentRenderProps<typeof OpenUIDropdownMenuPropsSchema> = $props();
</script>

<DropdownMenu
  triggerLabel={props.triggerLabel ?? 'Actions'}
  items={props.items ?? []}
  side={props.side}
  align={props.align}
/>
