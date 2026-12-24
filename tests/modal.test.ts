import { render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import Modal from '../src/lib/components/Modal.svelte';
import { ModalPropsSchema } from '../src/lib/schemas/modal.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

describe('ModalPropsSchema', () => {
  it('validates modal props and rejects missing title or invalid size', () => {
    expect(
      ModalPropsSchema.parse({
        open: true,
        title: 'Confirm action',
        description: 'Review your changes before continuing.',
        size: 'lg',
        closeLabel: 'Dismiss modal'
      })
    ).toEqual({
      open: true,
      title: 'Confirm action',
      description: 'Review your changes before continuing.',
      size: 'lg',
      closeLabel: 'Dismiss modal'
    });

    expect(ModalPropsSchema.safeParse({ description: 'Missing title' }).success).toBe(false);
    expect(ModalPropsSchema.safeParse({ title: 'Bad size', size: 'xl' }).success).toBe(false);
  });
});

describe('Modal', () => {
  it('renders open dialog with title, description, body, and footer and passes a11y', async () => {
    const children = createRawSnippet(() => ({
      render: () => '<p>Dialog body content.</p>'
    }));
    const footer = createRawSnippet(() => ({
      render: () => '<button type="button">Save</button>'
    }));

    render(Modal, {
      open: true,
      title: 'Confirm action',
      description: 'Review your changes before continuing.',
      size: 'lg',
      children,
      footer
    });

    const dialog = await screen.findByRole('dialog', { name: 'Confirm action' });
    expect(dialog).toHaveClass('ui-modal', 'ui-modal--lg');
    expect(dialog.querySelector('.ui-dialog__title')).toHaveTextContent('Confirm action');
    expect(dialog.querySelector('.ui-dialog__description')).toHaveTextContent(
      'Review your changes before continuing.'
    );
    expect(dialog.querySelector('.ui-dialog__body')).toHaveTextContent('Dialog body content.');
    expect(dialog.querySelector('.ui-dialog__footer')).toHaveTextContent('Save');

    await expectNoA11yViolations(document.body);
  });

  it('closes on Escape key and invokes onopenchange(false)', async () => {
    const user = userEvent.setup();
    const onopenchange = vi.fn();

    render(Modal, {
      open: true,
      title: 'Escape test',
      onopenchange
    });

    await screen.findByRole('dialog', { name: 'Escape test' });
    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(onopenchange).toHaveBeenCalledWith(false);
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('closes when clicking the close button and invokes onopenchange(false)', async () => {
    const user = userEvent.setup();
    const onopenchange = vi.fn();

    render(Modal, {
      open: true,
      title: 'Close button test',
      closeLabel: 'Dismiss dialog',
      onopenchange
    });

    await screen.findByRole('dialog', { name: 'Close button test' });
    const closeButton = screen.getByRole('button', { name: 'Dismiss dialog' });
    await user.click(closeButton);

    await waitFor(() => {
      expect(onopenchange).toHaveBeenCalledWith(false);
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('forwards rest attributes onto Dialog.Content', async () => {
    render(Modal, {
      open: true,
      title: 'Rest forwarding',
      id: 'settings-modal',
      'data-testid': 'modal-content',
      'data-tour': 'modal-step',
      'aria-label': 'Custom modal label',
      class: 'extra-modal'
    });

    const el = await screen.findByTestId('modal-content');
    expect(el).toHaveAttribute('id', 'settings-modal');
    expect(el).toHaveAttribute('data-tour', 'modal-step');
    expect(el).toHaveAttribute('aria-label', 'Custom modal label');
    expect(el).toHaveClass('ui-modal', 'ui-modal--md', 'extra-modal');

    await expectNoA11yViolations(document.body);
  });
});
