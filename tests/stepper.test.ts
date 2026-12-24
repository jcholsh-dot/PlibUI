import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Stepper from '../src/lib/components/Stepper.svelte';
import { StepItemSchema, StepperPropsSchema } from '../src/lib/schemas/stepper.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

const sampleSteps = [
  { id: 'account', label: 'Account', description: 'Basic details' },
  { id: 'billing', label: 'Billing', description: 'Payment method' },
  { id: 'review', label: 'Review', description: 'Confirm order' }
];

describe('stepper schemas', () => {
  it('parses valid stepper schemas and rejects invalid statuses', () => {
    expect(StepItemSchema.parse({ id: 's1', label: 'Start', status: 'complete' }).status).toBe(
      'complete'
    );
    expect(
      StepperPropsSchema.parse({
        steps: sampleSteps,
        activeStep: 1,
        orientation: 'vertical',
        ariaLabel: 'Setup progress'
      }).orientation
    ).toBe('vertical');

    expect(() => StepItemSchema.parse({ id: 's1', label: 'Start', status: 'done' })).toThrow();
    expect(() => StepperPropsSchema.parse({ steps: sampleSteps, activeStep: -1 })).toThrow();
  });
});

describe('Stepper', () => {
  it('renders non-interactive steps with aria-current="step" and completed sr-only label', async () => {
    const { container } = render(Stepper, {
      props: {
        steps: sampleSteps,
        activeStep: 1,
        orientation: 'vertical',
        ariaLabel: 'Onboarding progress',
        id: 'onboarding-stepper',
        'data-testid': 'stepper-nav',
        'data-tour': 'onboarding-steps',
        'aria-describedby': 'stepper-help'
      }
    });

    const nav = screen.getByTestId('stepper-nav');
    expect(nav.tagName).toBe('NAV');
    expect(nav.getAttribute('id')).toBe('onboarding-stepper');
    expect(nav.getAttribute('aria-label')).toBe('Onboarding progress');
    expect(nav.getAttribute('aria-describedby')).toBe('stepper-help');
    expect(nav.getAttribute('data-tour')).toBe('onboarding-steps');

    const list = container.querySelector('ol.ui-stepper');
    expect(list?.classList.contains('ui-stepper--vertical')).toBe(true);

    expect(container.querySelectorAll('button')).toHaveLength(0);
    expect(container.querySelectorAll('div.ui-step-trigger')).toHaveLength(3);

    const items = Array.from(container.querySelectorAll('li.ui-step'));
    expect(items[0]?.classList.contains('ui-step--complete')).toBe(true);
    expect(items[0]?.getAttribute('aria-current')).toBeNull();
    expect(items[0]?.textContent).toContain('✓');
    expect(items[0]?.textContent).toContain('Completed:');
    expect(items[0]?.querySelector('[aria-hidden="true"]')?.textContent).toBe('✓');

    expect(items[1]?.classList.contains('ui-step--current')).toBe(true);
    expect(items[1]?.getAttribute('aria-current')).toBe('step');
    expect(items[1]?.querySelector('.ui-step__indicator')?.textContent?.trim()).toBe('2');

    expect(items[2]?.classList.contains('ui-step--upcoming')).toBe(true);
    expect(items[2]?.querySelector('.ui-step__indicator')?.textContent?.trim()).toBe('3');

    await expectNoA11yViolations(container);
  });

  it('renders interactive buttons and invokes onstepselect with index and step', async () => {
    const user = userEvent.setup();
    const onstepselect = vi.fn();

    const { container } = render(Stepper, {
      props: {
        steps: [
          { id: 'account', label: 'Account', status: 'complete' },
          { id: 'billing', label: 'Billing', status: 'current' },
          { id: 'review', label: 'Review', status: 'upcoming' }
        ],
        onstepselect
      }
    });

    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(3);
    expect(container.querySelector('nav')?.getAttribute('aria-label')).toBe('Progress');

    await user.click(buttons[0]!);
    expect(onstepselect).toHaveBeenCalledTimes(1);
    expect(onstepselect).toHaveBeenCalledWith(0, {
      id: 'account',
      label: 'Account',
      status: 'complete'
    });

    await expectNoA11yViolations(container);
  });
});
