import { render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import Drawer from '../src/lib/components/Drawer.svelte';
import { DrawerPropsSchema } from '../src/lib/schemas/drawer.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

describe('DrawerPropsSchema', () => {
  it('validates drawer props and rejects missing title or invalid side', () => {
    expect(
      DrawerPropsSchema.parse({
        open: true,
        title: 'Filters',
        description: 'Refine visible records.',
        side: 'left',
        closeLabel: 'Dismiss filters'
      })
    ).toEqual({
      open: true,
      title: 'Filters',
      description: 'Refine visible records.',
      side: 'left',
      closeLabel: 'Dismiss filters'
    });

    expect(DrawerPropsSchema.safeParse({ side: 'right' }).success).toBe(false);
    expect(DrawerPropsSchema.safeParse({ title: 'Bad side', side: 'top' }).success).toBe(false);
  });
});

describe('Drawer', () => {
  it.each(['left', 'right', 'bottom'] as const)(
    'renders side=%s drawer with title, description, and body and passes a11y',
    async (side) => {
      const children = createRawSnippet(() => ({
        render: () => '<p>Drawer body content.</p>'
      }));

      render(Drawer, {
        open: true,
        title: `Drawer ${side}`,
        description: 'Supporting drawer text.',
        side,
        children
      });

      const dialog = await screen.findByRole('dialog', { name: `Drawer ${side}` });
      expect(dialog).toHaveClass('ui-drawer', `ui-drawer--${side}`);
      expect(dialog.querySelector('.ui-dialog__title')).toHaveTextContent(`Drawer ${side}`);
      expect(dialog.querySelector('.ui-dialog__description')).toHaveTextContent(
        'Supporting drawer text.'
      );
      expect(dialog.querySelector('.ui-dialog__body')).toHaveTextContent('Drawer body content.');

      await expectNoA11yViolations(document.body);
    }
  );

  it('closes on Escape key and invokes onopenchange(false)', async () => {
    const user = userEvent.setup();
    const onopenchange = vi.fn();

    render(Drawer, {
      open: true,
      title: 'Escape drawer',
      onopenchange
    });

    await screen.findByRole('dialog', { name: 'Escape drawer' });
    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(onopenchange).toHaveBeenCalledWith(false);
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('closes when clicking the close button and invokes onopenchange(false)', async () => {
    const user = userEvent.setup();
    const onopenchange = vi.fn();

    render(Drawer, {
      open: true,
      title: 'Close button drawer',
      closeLabel: 'Hide drawer',
      onopenchange
    });

    await screen.findByRole('dialog', { name: 'Close button drawer' });
    await user.click(screen.getByRole('button', { name: 'Hide drawer' }));

    await waitFor(() => {
      expect(onopenchange).toHaveBeenCalledWith(false);
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('forwards rest attributes onto Dialog.Content', async () => {
    render(Drawer, {
      open: true,
      title: 'Rest forwarding drawer',
      id: 'filters-drawer',
      'data-testid': 'drawer-content',
      'data-tour': 'drawer-step',
      'aria-label': 'Custom drawer label',
      class: 'extra-drawer'
    });

    const el = await screen.findByTestId('drawer-content');
    expect(el).toHaveAttribute('id', 'filters-drawer');
    expect(el).toHaveAttribute('data-tour', 'drawer-step');
    expect(el).toHaveAttribute('aria-label', 'Custom drawer label');
    expect(el).toHaveClass('ui-drawer', 'ui-drawer--right', 'extra-drawer');

    await expectNoA11yViolations(document.body);
  });
});
