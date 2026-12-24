<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import type { ToastItem } from '../schemas/toast.js';
  import { cn } from '../utils/cn.js';

  type OwnProps = {
    toasts: ToastItem[];
    ariaLabel?: string;
    ondismiss?: (id: string) => void;
    class?: string;
  };

  type Props = OwnProps & Omit<HTMLAttributes<HTMLDivElement>, keyof OwnProps | 'children'>;

  let {
    toasts,
    ariaLabel = 'Notifications',
    ondismiss,
    class: className,
    ...rest
  }: Props = $props();
</script>

<div {...rest} class={cn('ui-toast-viewport', className)} role="region" aria-label={ariaLabel}>
  {#each toasts as toast (toast.id)}
    <div
      class={cn('ui-toast', `ui-toast--${toast.tone ?? 'info'}`)}
      role={toast.tone === 'danger' || toast.tone === 'warning' ? 'alert' : 'status'}
    >
      <div class="ui-toast__body">
        <p class="ui-toast__title">{toast.title}</p>
        {#if toast.description}
          <p class="ui-toast__description">{toast.description}</p>
        {/if}
      </div>
      <button
        type="button"
        class="ui-toast__dismiss"
        aria-label="Dismiss notification"
        onclick={() => ondismiss?.(toast.id)}
      >
        ×
      </button>
    </div>
  {/each}
</div>
