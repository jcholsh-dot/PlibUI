<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import type { StepItem } from '../schemas/stepper.js';
  import { cn } from '../utils/cn.js';

  type StepStatus = NonNullable<StepItem['status']>;

  interface Props extends HTMLAttributes<HTMLElement> {
    steps: StepItem[];
    activeStep?: number;
    orientation?: 'horizontal' | 'vertical';
    ariaLabel?: string;
    onstepselect?: (index: number, step: StepItem) => void;
    class?: string;
  }

  let {
    steps,
    activeStep = 0,
    orientation = 'horizontal',
    ariaLabel = 'Progress',
    onstepselect,
    class: className,
    'aria-label': ariaLabelProp,
    ...rest
  }: Props = $props();

  function resolveStatus(step: StepItem, index: number): StepStatus {
    if (step.status) return step.status;
    if (index < activeStep) return 'complete';
    if (index === activeStep) return 'current';
    return 'upcoming';
  }

  const resolvedSteps = $derived(
    steps.map((step, index) => ({
      step,
      index,
      status: resolveStatus(step, index)
    }))
  );
</script>

{#snippet stepBody(step: StepItem, index: number, status: StepStatus)}
  <span class="ui-step__indicator">
    {#if status === 'complete'}
      <span aria-hidden="true">✓</span>
      <span class="ui-sr-only">Completed: </span>
    {:else}
      {index + 1}
    {/if}
  </span>
  <span class="ui-step__body">
    <span class="ui-step__label">{step.label}</span>
    {#if step.description}
      <span class="ui-step__desc">{step.description}</span>
    {/if}
  </span>
{/snippet}

<nav aria-label={ariaLabelProp ?? ariaLabel} {...rest}>
  <ol class={cn('ui-stepper', `ui-stepper--${orientation}`, className)}>
    {#each resolvedSteps as { step, index, status } (step.id)}
      <li
        class={cn('ui-step', `ui-step--${status}`)}
        aria-current={status === 'current' ? 'step' : undefined}
      >
        {#if onstepselect}
          <button
            type="button"
            class="ui-step-trigger"
            onclick={() => onstepselect(index, step)}
          >
            {@render stepBody(step, index, status)}
          </button>
        {:else}
          <div class="ui-step-trigger">
            {@render stepBody(step, index, status)}
          </div>
        {/if}
      </li>
    {/each}
  </ol>
</nav>
