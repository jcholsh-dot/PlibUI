import { render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { createRawSnippet } from 'svelte';
import { describe, expect, it } from 'vitest';
import Tooltip from '../src/lib/components/Tooltip.svelte';
import { TooltipPropsSchema } from '../src/lib/schemas/tooltip.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

describe('TooltipPropsSchema', () => {
  it('validates tooltip props and rejects invalid values', () => {
    expect(
      TooltipPropsSchema.parse({
        content: 'Copy link to clipboard',
        triggerLabel: 'Copy',
        side: 'bottom',
        delayDuration: 0
      })
    ).toEqual({
      content: 'Copy link to clipboard',
      triggerLabel: 'Copy',
      side: 'bottom',
      delayDuration: 0
    });

    expect(TooltipPropsSchema.safeParse({ content: '' }).success).toBe(false);
    expect(TooltipPropsSchema.safeParse({ content: 'Hi', side: 'diagonal' }).success).toBe(false);
    expect(TooltipPropsSchema.safeParse({ content: 'Hi', delayDuration: -5 }).success).toBe(false);
  });
});

describe('Tooltip', () => {
  it('opens on focus and dismisses with Escape', async () => {
    const user = userEvent.setup();
    render(Tooltip, {
      content: 'More information about this field',
      triggerLabel: 'Help',
      delayDuration: 0
    });

    const trigger = screen.getByRole('button', { name: 'Help' });
    await expectNoA11yViolations(document.body);

    trigger.focus();
    await waitFor(() => {
      expect(screen.getByRole('tooltip')).toHaveTextContent('More information about this field');
    });
    expect(screen.getByRole('tooltip')).toHaveClass('ui-tooltip');
    await expectNoA11yViolations(document.body);

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });
  });

  it('forwards rest attributes and renders custom trigger children', async () => {
    const children = createRawSnippet(() => ({
      render: () => '<span>?</span>'
    }));

    const { container } = render(Tooltip, {
      id: 'info-trigger',
      'data-testid': 'tooltip-trigger',
      'data-tour': 'help-icon',
      'aria-label': 'Additional details',
      class: 'custom-trigger',
      content: 'Helpful context',
      open: true,
      children
    });

    const trigger = screen.getByTestId('tooltip-trigger');
    expect(trigger).toHaveAttribute('id', 'info-trigger');
    expect(trigger).toHaveAttribute('data-tour', 'help-icon');
    expect(trigger).toHaveAttribute('aria-label', 'Additional details');
    expect(trigger).toHaveClass('ui-btn', 'ui-btn--ghost', 'ui-btn--sm', 'custom-trigger');
    expect(trigger).toHaveTextContent('?');
    await waitFor(() => {
      expect(screen.getByRole('tooltip')).toHaveTextContent('Helpful context');
    });

    await expectNoA11yViolations(container);
  });
});
