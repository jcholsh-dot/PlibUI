<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Badge from '../../components/Badge.svelte';
  import type { OpenUIBadgePropsSchema } from '../schemas.js';

  let { props }: ComponentRenderProps<typeof OpenUIBadgePropsSchema> = $props();
</script>

<Badge
  label={props.label ?? ''}
  tone={props.tone}
  pill={props.pill}
  outline={props.outline}
  dot={props.dot}
/>
