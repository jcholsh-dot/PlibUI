import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import Combobox from '../src/lib/components/Combobox.svelte';
import { ComboboxPropsSchema } from '../src/lib/schemas/combobox.js';
import type { SelectOption } from '../src/lib/schemas/select.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

const options: SelectOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' }
];

describe('combobox schema', () => {
  it('parses valid ComboboxProps and rejects invalid shapes', () => {
    const parsed = ComboboxPropsSchema.parse({
      label: 'Fruit',
      placeholder: 'Search fruit...',
      value: 'apple',
      options,
      emptyText: 'No fruit found.',
      disabled: false,
      hint: 'Type to narrow results.',
      name: 'fruit'
    });
    expect(parsed.options).toHaveLength(3);
    expect(parsed.emptyText).toBe('No fruit found.');
    expect(() => ComboboxPropsSchema.parse({ options: 123 })).toThrow();
  });
});

describe('Combobox', () => {
  it('links label, hint, error, and forwards rest attributes to input', async () => {
    const { container } = render(Combobox, {
      props: {
        id: 'fruit-combo',
        label: 'Favorite fruit',
        hint: 'Start typing to filter.',
        error: 'Pick a fruit.',
        options,
        'data-testid': 'fruit-input',
        'data-tour': 'fruit-step',
        'aria-describedby': 'extra-note'
      }
    });

    const input = screen.getByTestId('fruit-input');
    const label = container.querySelector('label.ui-field__label');

    expect(input.tagName).toBe('INPUT');
    expect(input.classList.contains('ui-combobox-input')).toBe(true);
    expect(input.getAttribute('id')).toBe('fruit-combo');
    expect(input.getAttribute('data-tour')).toBe('fruit-step');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe(
      'extra-note fruit-combo-hint fruit-combo-error'
    );
    expect(label?.getAttribute('for')).toBe('fruit-combo');
    expect(screen.getByRole('alert').textContent).toBe('Pick a fruit.');

    await expectNoA11yViolations(container);
  });

  it('filters options by query, shows emptyText, selects via keyboard, and closes on Escape', async () => {
    const onchange = vi.fn();
    render(Combobox, {
      props: {
        label: 'Fruit',
        options,
        emptyText: 'No matching fruit.',
        onchange,
        'data-testid': 'combo-input'
      }
    });

    const input = screen.getByTestId('combo-input');
    const toggle = screen.getByRole('button', { name: 'Toggle options' });

    await fireEvent.click(toggle);
    await waitFor(() => {
      expect(screen.getByRole('listbox')).toBeInTheDocument();
      expect(screen.getAllByRole('option')).toHaveLength(3);
    });

    await fireEvent.input(input, { target: { value: 'ban' } });
    await waitFor(() => {
      const items = screen.getAllByRole('option');
      expect(items).toHaveLength(1);
      expect(items[0].textContent).toContain('Banana');
    });

    await fireEvent.keyDown(input, { key: 'ArrowDown' });
    await fireEvent.keyDown(input, { key: 'Enter' });

    await waitFor(() => {
      expect(onchange).toHaveBeenCalledWith('banana');
    });

    await fireEvent.click(toggle);
    await waitFor(() => {
      expect(screen.getByRole('listbox')).toBeInTheDocument();
    });

    await fireEvent.input(input, { target: { value: 'zzz' } });
    await waitFor(() => {
      expect(screen.getByText('No matching fruit.')).toBeInTheDocument();
    });

    await expectNoA11yViolations(document.body);

    await fireEvent.keyDown(input, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
  });
});
