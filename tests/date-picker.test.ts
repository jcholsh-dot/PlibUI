import { render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import DatePicker from '../src/lib/components/DatePicker.svelte';
import { DatePickerPropsSchema } from '../src/lib/schemas/date-picker.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

describe('DatePickerPropsSchema', () => {
  it('validates ISO dates and rejects malformed or impossible values', () => {
    expect(
      DatePickerPropsSchema.parse({
        label: 'Start date',
        value: '2026-05-14',
        minValue: '2026-01-01',
        maxValue: '2026-12-31',
        required: true,
        locale: 'en-US'
      })
    ).toEqual({
      label: 'Start date',
      value: '2026-05-14',
      minValue: '2026-01-01',
      maxValue: '2026-12-31',
      required: true,
      locale: 'en-US'
    });

    expect(DatePickerPropsSchema.safeParse({ value: '14/05/2026' }).success).toBe(false);
    expect(DatePickerPropsSchema.safeParse({ value: '2026-13-01' }).success).toBe(false);
    expect(DatePickerPropsSchema.safeParse({ minValue: 'not-a-date' }).success).toBe(false);
  });
});

describe('DatePicker', () => {
  it('opens calendar, selects a date, emits ISO string, and closes on Escape', async () => {
    const user = userEvent.setup();
    const onchange = vi.fn();

    render(DatePicker, {
      label: 'Target date',
      value: '2026-05-14',
      hint: 'Format follows your locale.',
      onchange
    });

    const trigger = screen.getByRole('button', { name: 'Open calendar' });
    await expectNoA11yViolations(document.body);

    await user.click(trigger);
    await waitFor(() => {
      expect(document.querySelector('.ui-calendar-popover')).toBeInTheDocument();
    });

    const targetDay = document.querySelector('.ui-calendar__day[data-value="2026-05-15"]');
    expect(targetDay).not.toBeNull();
    await user.click(targetDay as HTMLElement);
    expect(onchange).toHaveBeenCalledWith('2026-05-15');

    await user.click(trigger);
    await waitFor(() => {
      expect(document.querySelector('.ui-calendar-popover')).toBeInTheDocument();
    });
    await expectNoA11yViolations(document.body);
    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(document.querySelector('.ui-calendar-popover')).not.toBeInTheDocument();
    });
  });

  it('tolerates invalid value safely, wires error state, and forwards rest attributes', async () => {
    const { container } = render(DatePicker, {
      id: 'due-date',
      'data-testid': 'date-input-group',
      'data-tour': 'due-date-picker',
      'aria-label': 'Due date input',
      label: 'Due date',
      value: 'invalid-date',
      error: 'Please choose a valid date.',
      required: true,
      name: 'dueDate',
      class: 'custom-datepicker'
    });

    const group = screen.getByTestId('date-input-group');
    expect(group).toHaveAttribute('id', 'due-date');
    expect(group).toHaveAttribute('data-tour', 'due-date-picker');
    expect(group).toHaveAttribute('aria-label', 'Due date input');
    expect(group).toHaveAttribute('aria-invalid', 'true');
    expect(group).toHaveAttribute('aria-describedby', 'due-date-error');
    expect(screen.getByRole('alert')).toHaveTextContent('Please choose a valid date.');
    expect(container.querySelector('.ui-datepicker__field')).toHaveClass('custom-datepicker');

    await expectNoA11yViolations(container);
  });
});
