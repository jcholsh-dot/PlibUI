import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import Alert from '../src/lib/components/Alert.svelte';
import { AlertPropsSchema } from '../src/lib/schemas/alert.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

describe('AlertPropsSchema', () => {
  it('validates alert props and rejects missing description or invalid tone', () => {
    expect(
      AlertPropsSchema.parse({
        tone: 'warning',
        title: 'Heads up',
        description: 'Changes take effect immediately.',
        dismissible: true
      })
    ).toEqual({
      tone: 'warning',
      title: 'Heads up',
      description: 'Changes take effect immediately.',
      dismissible: true
    });

    expect(AlertPropsSchema.safeParse({ title: 'No body' }).success).toBe(false);
    expect(AlertPropsSchema.safeParse({ tone: 'neutral', description: 'Nope' }).success).toBe(
      false
    );
  });
});

describe('Alert', () => {
  it('maps tones to appropriate live-region roles', async () => {
    const { container, rerender } = render(Alert, {
      title: 'Saved',
      description: 'Settings updated.'
    });

    const el = screen.getByRole('status');
    expect(el).toHaveClass('ui-alert', 'ui-alert--info');
    expect(el.querySelector('.ui-alert__title')).toHaveTextContent('Saved');
    expect(el.querySelector('.ui-alert__description')).toHaveTextContent('Settings updated.');

    await rerender({ tone: 'success', title: 'Done', description: 'All good.' });
    expect(screen.getByRole('status')).toHaveClass('ui-alert--success');

    await rerender({ tone: 'warning', title: 'Caution', description: 'Check input.' });
    expect(screen.getByRole('alert')).toHaveClass('ui-alert--warning');

    await rerender({ tone: 'danger', title: 'Error', description: 'Request failed.' });
    expect(screen.getByRole('alert')).toHaveClass('ui-alert--danger');

    await expectNoA11yViolations(container);
  });

  it('dismisses cleanly and invokes ondismiss', async () => {
    const user = userEvent.setup();
    const ondismiss = vi.fn();
    const { container } = render(Alert, {
      tone: 'info',
      description: 'Dismissible notice.',
      dismissible: true,
      ondismiss
    });

    const dismissButton = screen.getByRole('button', { name: 'Dismiss notification' });
    await expectNoA11yViolations(container);

    await user.click(dismissButton);
    expect(ondismiss).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('forwards rest attributes, icon, and children snippet', async () => {
    const icon = createRawSnippet(() => ({
      render: () => '<span>!</span>'
    }));
    const children = createRawSnippet(() => ({
      render: () => '<span>Rich body content</span>'
    }));

    const { container } = render(Alert, {
      id: 'notice-alert',
      'data-testid': 'alert-box',
      'data-tour': 'notice-banner',
      'aria-label': 'System notice',
      class: 'custom-alert',
      icon,
      children
    });

    const el = screen.getByTestId('alert-box');
    expect(el).toHaveAttribute('id', 'notice-alert');
    expect(el).toHaveAttribute('data-tour', 'notice-banner');
    expect(el).toHaveAttribute('aria-label', 'System notice');
    expect(el).toHaveClass('ui-alert', 'custom-alert');
    expect(el.querySelector('.ui-alert__icon')).toHaveAttribute('aria-hidden', 'true');
    expect(el).toHaveTextContent('Rich body content');

    await expectNoA11yViolations(container);
  });
});
