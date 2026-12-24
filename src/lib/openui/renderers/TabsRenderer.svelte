<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Tabs from '../../components/Tabs.svelte';
  import type { OpenUITabsPropsSchema } from '../schemas.js';

  let { props }: ComponentRenderProps<typeof OpenUITabsPropsSchema> = $props();
</script>

<Tabs
  value={props.value}
  tabs={props.tabs ?? []}
  ariaLabel={props.ariaLabel}
/>
