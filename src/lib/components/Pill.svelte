<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import Badge from './Badge.svelte';

  type Props = Omit<ComponentProps<typeof Badge>, 'pill'>;

  let { ...rest }: Props = $props();
</script>

<Badge pill {...rest} />
