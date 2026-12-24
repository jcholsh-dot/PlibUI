import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import DropdownMenu from '../src/lib/components/DropdownMenu.svelte';
import {
  DropdownMenuItemSchema,
  DropdownMenuPropsSchema,
  type DropdownMenuItem
} from '../src/lib/schemas/dropdown-menu.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

const items: DropdownMenuItem[] = [
  { id: 'edit', label: 'Edit item' },
  { id: 'duplicate', label: 'Duplicate' },
  { id: 'disabled', label: 'Archive', disabled: true },
  { id: 'sep-1', label: '', separator: true },
  { id: 'delete', label: 'Delete item', danger: true }
];

describe('dropdown-menu schemas', () => {
  it('parses valid DropdownMenuItem and DropdownMenuProps and rejects invalid values', () => {
    expect(DropdownMenuItemSchema.parse({ id: 'edit', label: 'Edit' }).id).toBe('edit');
    expect(() => DropdownMenuItemSchema.parse({ id: 'edit' })).toThrow();

    const parsed = DropdownMenuPropsSchema.parse({
      triggerLabel: 'Actions',
      items,
      side: 'right',
      align: 'end'
    });
    expect(parsed.side).toBe('right');
    expect(parsed.align).toBe('end');
    expect(() =>
      DropdownMenuPropsSchema.parse({
        triggerLabel: 'Actions',
        items,
        side: 'diagonal'
      })
    ).toThrow();
  });
});

describe('DropdownMenu', () => {
  it('forwards rest attributes to the trigger and passes axe when closed', async () => {
    const { container } = render(DropdownMenu, {
      props: {
        id: 'row-actions',
        triggerLabel: 'Actions',
        items,
        'data-testid': 'menu-trigger',
        'data-tour': 'actions-step',
        'aria-label': 'Open row actions'
      }
    });

    const trigger = screen.getByTestId('menu-trigger');
    expect(trigger.tagName).toBe('BUTTON');
    expect(trigger.classList.contains('ui-btn')).toBe(true);
    expect(trigger.getAttribute('id')).toBe('row-actions');
    expect(trigger.getAttribute('data-tour')).toBe('actions-step');
    expect(trigger.getAttribute('aria-label')).toBe('Open row actions');

    await expectNoA11yViolations(container);
  });

  it('opens, selects an item callback, renders danger/separator, and closes on Escape', async () => {
    const onselect = vi.fn();
    render(DropdownMenu, {
      props: {
        triggerLabel: 'Actions',
        items,
        side: 'bottom',
        align: 'start',
        onselect,
        'data-testid': 'actions-btn'
      }
    });

    const trigger = screen.getByTestId('actions-btn');
    await fireEvent.keyDown(trigger, { key: 'Enter' });

    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });

    expect(screen.getByRole('separator')).toBeInTheDocument();
    const deleteItem = screen.getByRole('menuitem', { name: 'Delete item' });
    expect(deleteItem.classList.contains('ui-menu__item--danger')).toBe(true);

    await fireEvent.click(screen.getByRole('menuitem', { name: 'Edit item' }));
    await waitFor(() => {
      expect(onselect).toHaveBeenCalledWith(items[0]);
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });

    await fireEvent.keyDown(trigger, { key: 'Enter' });
    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });
    await expectNoA11yViolations(document.body);

    await fireEvent.keyDown(document.activeElement ?? trigger, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });
  });
});
