<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Toast from '../../components/Toast.svelte';
  import type { OpenUIToastPropsSchema } from '../schemas.js';

  let { props }: ComponentRenderProps<typeof OpenUIToastPropsSchema> = $props();
</script>

<Toast toasts={props.toasts ?? []} ariaLabel={props.ariaLabel} />
