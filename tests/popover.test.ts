import { render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import Popover from '../src/lib/components/Popover.svelte';
import { PopoverPropsSchema } from '../src/lib/schemas/popover.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

describe('PopoverPropsSchema', () => {
  it('validates popover props and rejects invalid side or align', () => {
    expect(
      PopoverPropsSchema.parse({
        open: false,
        triggerLabel: 'More options',
        side: 'top',
        align: 'end'
      })
    ).toEqual({
      open: false,
      triggerLabel: 'More options',
      side: 'top',
      align: 'end'
    });

    expect(PopoverPropsSchema.safeParse({ side: 'middle' }).success).toBe(false);
    expect(PopoverPropsSchema.safeParse({ align: 'stretch' }).success).toBe(false);
  });
});

describe('Popover', () => {
  it('opens on trigger click, closes on Escape, and passes a11y', async () => {
    const user = userEvent.setup();
    const onopenchange = vi.fn();
    const children = createRawSnippet(() => ({
      render: () => '<p>Popover details.</p>'
    }));

    render(Popover, {
      triggerLabel: 'Open menu',
      onopenchange,
      children
    });

    const trigger = screen.getByRole('button', { name: 'Open menu' });
    expect(trigger).toHaveClass('ui-btn', 'ui-btn--secondary', 'ui-btn--md');
    expect(screen.queryByText('Popover details.')).not.toBeInTheDocument();

    await user.click(trigger);

    await waitFor(() => {
      expect(onopenchange).toHaveBeenCalledWith(true);
      expect(screen.getByText('Popover details.')).toBeInTheDocument();
    });

    await expectNoA11yViolations(document.body);

    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(onopenchange).toHaveBeenCalledWith(false);
      expect(screen.queryByText('Popover details.')).not.toBeInTheDocument();
    });
  });

  it('forwards rest attributes onto Popover.Content', async () => {
    const children = createRawSnippet(() => ({
      render: () => '<p>Forwarded content.</p>'
    }));

    render(Popover, {
      open: true,
      triggerLabel: 'Info',
      id: 'info-popover',
      'data-testid': 'popover-content',
      'data-tour': 'popover-step',
      'aria-label': 'Additional info',
      class: 'extra-popover',
      children
    });

    const el = await screen.findByTestId('popover-content');
    expect(el).toHaveAttribute('id', 'info-popover');
    expect(el).toHaveAttribute('data-tour', 'popover-step');
    expect(el).toHaveAttribute('aria-label', 'Additional info');
    expect(el).toHaveClass('ui-popover', 'extra-popover');

    await expectNoA11yViolations(document.body);
  });
});
