import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Toast from '../src/lib/components/Toast.svelte';
import { ToastPropsSchema, type ToastItem } from '../src/lib/schemas/toast.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

const sampleToasts: ToastItem[] = [
  { id: 't1', tone: 'info', title: 'Sync started', description: 'Fetching updates.' },
  { id: 't2', tone: 'success', title: 'Saved changes' },
  { id: 't3', tone: 'warning', title: 'Slow connection' },
  { id: 't4', tone: 'danger', title: 'Upload failed', description: 'Please retry.' }
];

describe('ToastPropsSchema', () => {
  it('validates toast list and rejects invalid entries', () => {
    expect(
      ToastPropsSchema.parse({
        ariaLabel: 'Status messages',
        toasts: [
          {
            id: 'note-1',
            tone: 'success',
            title: 'Done',
            description: 'Item created.',
            durationMs: 4000
          }
        ]
      })
    ).toEqual({
      ariaLabel: 'Status messages',
      toasts: [
        {
          id: 'note-1',
          tone: 'success',
          title: 'Done',
          description: 'Item created.',
          durationMs: 4000
        }
      ]
    });

    expect(
      ToastPropsSchema.safeParse({ toasts: [{ id: 'bad', title: '', durationMs: 1000 }] }).success
    ).toBe(false);
    expect(
      ToastPropsSchema.safeParse({ toasts: [{ id: 'bad', tone: 'neutral', title: 'Nope' }] })
        .success
    ).toBe(false);
    expect(
      ToastPropsSchema.safeParse({ toasts: [{ id: 'bad', title: 'Bad', durationMs: 0 }] }).success
    ).toBe(false);
  });
});

describe('Toast', () => {
  it('maps tones to live-region roles and invokes ondismiss with toast id', async () => {
    const user = userEvent.setup();
    const ondismiss = vi.fn();
    const { container } = render(Toast, {
      toasts: sampleToasts,
      ondismiss
    });

    expect(screen.getByRole('region', { name: 'Notifications' })).toHaveClass('ui-toast-viewport');

    const statusItems = screen.getAllByRole('status');
    const alertItems = screen.getAllByRole('alert');
    expect(statusItems).toHaveLength(2);
    expect(alertItems).toHaveLength(2);
    expect(statusItems[0]).toHaveClass('ui-toast', 'ui-toast--info');
    expect(statusItems[1]).toHaveClass('ui-toast', 'ui-toast--success');
    expect(alertItems[0]).toHaveClass('ui-toast', 'ui-toast--warning');
    expect(alertItems[1]).toHaveClass('ui-toast', 'ui-toast--danger');

    await expectNoA11yViolations(container);

    const dismissButtons = screen.getAllByRole('button', { name: 'Dismiss notification' });
    await user.click(dismissButtons[3]);
    expect(ondismiss).toHaveBeenCalledTimes(1);
    expect(ondismiss).toHaveBeenCalledWith('t4');
  });

  it('forwards rest attributes to the viewport region', async () => {
    const { container } = render(Toast, {
      id: 'toast-region',
      'data-testid': 'toast-viewport',
      'data-tour': 'notifications-area',
      'aria-describedby': 'toast-help',
      class: 'custom-toasts',
      ariaLabel: 'App alerts',
      toasts: [{ id: 't1', title: 'Connected' }]
    });

    const region = screen.getByTestId('toast-viewport');
    expect(region).toHaveAttribute('id', 'toast-region');
    expect(region).toHaveAttribute('data-tour', 'notifications-area');
    expect(region).toHaveAttribute('aria-describedby', 'toast-help');
    expect(region).toHaveAttribute('aria-label', 'App alerts');
    expect(region).toHaveClass('ui-toast-viewport', 'custom-toasts');

    await expectNoA11yViolations(container);
  });
});
