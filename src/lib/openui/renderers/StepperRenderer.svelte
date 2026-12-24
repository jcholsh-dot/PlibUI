<script lang="ts">
  import type { ComponentRenderProps } from '@openuidev/svelte-lang';
  import Stepper from '../../components/Stepper.svelte';
  import type { OpenUIStepperPropsSchema } from '../schemas.js';

  let { props }: ComponentRenderProps<typeof OpenUIStepperPropsSchema> = $props();
</script>

<Stepper
  steps={props.steps ?? []}
  activeStep={props.activeStep}
  orientation={props.orientation}
  ariaLabel={props.ariaLabel}
/>
