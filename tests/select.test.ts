import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import Select from '../src/lib/components/Select.svelte';
import {
  SelectOptionSchema,
  SelectPropsSchema,
  type SelectOption
} from '../src/lib/schemas/select.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

const options: SelectOption[] = [
  { value: 'alpha', label: 'Alpha' },
  { value: 'beta', label: 'Beta' },
  { value: 'gamma', label: 'Gamma', disabled: true }
];

describe('select schemas', () => {
  it('parses valid SelectOption and SelectProps and rejects invalid shapes', () => {
    expect(SelectOptionSchema.parse({ value: 'alpha', label: 'Alpha' }).label).toBe('Alpha');
    expect(() => SelectOptionSchema.parse({ value: 'alpha' })).toThrow();

    const parsed = SelectPropsSchema.parse({
      label: 'Priority',
      placeholder: 'Choose priority',
      value: 'alpha',
      options,
      disabled: false,
      required: true,
      name: 'priority',
      hint: 'Pick one option.',
      error: undefined
    });
    expect(parsed.options).toHaveLength(3);
    expect(() => SelectPropsSchema.parse({ options: 'bad' })).toThrow();
  });
});

describe('Select', () => {
  it('links label, hint, error, and forwards rest attributes to trigger', async () => {
    const { container } = render(Select, {
      props: {
        id: 'priority-select',
        label: 'Priority',
        hint: 'Used for sorting.',
        error: 'Select a priority.',
        required: true,
        options,
        'data-testid': 'select-trigger',
        'data-tour': 'priority-step',
        'aria-describedby': 'external-help'
      }
    });

    const trigger = screen.getByTestId('select-trigger');
    const label = container.querySelector('label.ui-field__label');

    expect(trigger.classList.contains('ui-select-trigger')).toBe(true);
    expect(trigger.getAttribute('id')).toBe('priority-select');
    expect(trigger.getAttribute('data-tour')).toBe('priority-step');
    expect(trigger.getAttribute('aria-invalid')).toBe('true');
    expect(trigger.getAttribute('aria-required')).toBe('true');
    expect(trigger.getAttribute('aria-describedby')).toBe(
      'external-help priority-select-hint priority-select-error'
    );
    expect(label?.getAttribute('for')).toBe('priority-select');
    expect(screen.getByRole('alert').textContent).toBe('Select a priority.');

    await expectNoA11yViolations(container);
  });

  it('opens, selects via keyboard, fires onchange, and closes on Escape', async () => {
    const onchange = vi.fn();
    render(Select, {
      props: {
        label: 'Tier',
        placeholder: 'Pick a tier',
        options,
        onchange,
        'data-testid': 'tier-trigger'
      }
    });

    const trigger = screen.getByTestId('tier-trigger');
    expect(trigger.textContent).toContain('Pick a tier');

    await fireEvent.click(trigger);
    await waitFor(() => {
      expect(screen.getByRole('listbox')).toBeInTheDocument();
    });
    expect(screen.getByRole('option', { name: 'Alpha' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Beta' })).toBeInTheDocument();

    await fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    await fireEvent.keyDown(trigger, { key: 'Enter' });

    await waitFor(() => {
      expect(onchange).toHaveBeenCalledWith('beta');
      expect(trigger.textContent).toContain('Beta');
    });

    await fireEvent.click(trigger);
    await waitFor(() => {
      expect(screen.getByRole('listbox')).toBeInTheDocument();
    });
    await expectNoA11yViolations(document.body);

    await fireEvent.keyDown(document.activeElement ?? trigger, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
    expect(trigger.textContent).toContain('Beta');
  });
});
