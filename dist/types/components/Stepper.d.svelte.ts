import type { HTMLAttributes } from 'svelte/elements';
import type { StepItem } from '../schemas/stepper.js';
interface Props extends HTMLAttributes<HTMLElement> {
    steps: StepItem[];
    activeStep?: number;
    orientation?: 'horizontal' | 'vertical';
    ariaLabel?: string;
    onstepselect?: (index: number, step: StepItem) => void;
    class?: string;
}
declare const Stepper: import("svelte").Component<Props, {}, "">;
type Stepper = ReturnType<typeof Stepper>;
export default Stepper;
