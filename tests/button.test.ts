import { render, screen, fireEvent } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import Button from '../src/lib/components/Button.svelte';
import { ButtonPropsSchema } from '../src/lib/schemas/button.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

describe('ButtonPropsSchema', () => {
  it('accepts valid button props and rejects invalid enums', () => {
    expect(
      ButtonPropsSchema.parse({
        label: 'Save changes',
        variant: 'primary',
        size: 'lg',
        type: 'submit',
        href: '/next',
        disabled: false,
        loading: true,
        pill: true,
        fullWidth: true
      })
    ).toMatchObject({ label: 'Save changes', variant: 'primary', size: 'lg' });

    expect(ButtonPropsSchema.parse({})).toEqual({});
    expect(ButtonPropsSchema.safeParse({ variant: 'invalid' }).success).toBe(false);
    expect(ButtonPropsSchema.safeParse({ size: 'xl' }).success).toBe(false);
    expect(ButtonPropsSchema.safeParse({ type: 'link' }).success).toBe(false);
  });
});

describe('Button', () => {
  it('renders variants, sizes, pill, fullWidth, and defaults to type="button"', async () => {
    const { container, rerender } = render(Button, { label: 'Primary Action' });
    const btn = screen.getByRole('button', { name: 'Primary Action' });
    expect(btn).toHaveAttribute('type', 'button');
    expect(btn).toHaveClass('ui-btn', 'ui-btn--primary', 'ui-btn--md');

    await rerender({
      label: 'Delete Item',
      variant: 'danger',
      size: 'lg',
      type: 'submit',
      pill: true,
      fullWidth: true
    });
    expect(btn).toHaveAttribute('type', 'submit');
    expect(btn).toHaveClass('ui-btn--danger', 'ui-btn--lg', 'ui-btn--pill', 'ui-btn--full');

    for (const variant of ['secondary', 'soft', 'ghost'] as const) {
      await rerender({ label: variant, variant, size: 'sm' });
      expect(btn).toHaveClass(`ui-btn--${variant}`, 'ui-btn--sm');
    }

    await expectNoA11yViolations(container);
  });

  it('handles loading and disabled states on buttons', async () => {
    const onclick = vi.fn();
    const { container, rerender } = render(Button, {
      label: 'Submitting',
      loading: true,
      onclick
    });

    const btn = screen.getByRole('button', { name: 'Submitting' });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute('aria-busy', 'true');
    const spinner = container.querySelector('.ui-btn__spinner');
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveAttribute('aria-hidden', 'true');
    await fireEvent.click(btn);
    expect(onclick).not.toHaveBeenCalled();

    await rerender({ label: 'Disabled', loading: false, disabled: true, onclick });
    expect(btn).toBeDisabled();
    expect(btn).not.toHaveAttribute('aria-busy');
    expect(container.querySelector('.ui-btn__spinner')).not.toBeInTheDocument();

    await expectNoA11yViolations(container);
  });

  it('renders an anchor when href is defined and makes disabled links inert', async () => {
    const onclick = vi.fn();
    const { container, rerender } = render(Button, {
      label: 'View details',
      href: '/details',
      onclick
    });

    const link = screen.getByRole('link', { name: 'View details' });
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', '/details');
    expect(link).not.toHaveAttribute('aria-disabled');
    expect(link).not.toHaveAttribute('tabindex');

    await rerender({
      label: 'View details',
      href: '/details',
      disabled: true,
      onclick
    });
    const disabledLink = screen.getByRole('link', { name: 'View details' });
    expect(disabledLink).not.toHaveAttribute('href');
    expect(disabledLink).toHaveAttribute('aria-disabled', 'true');
    expect(disabledLink).toHaveAttribute('tabindex', '-1');
    await fireEvent.click(disabledLink);
    expect(onclick).not.toHaveBeenCalled();

    await rerender({
      label: 'Loading link',
      href: '/details',
      loading: true,
      onclick
    });
    const loadingLink = screen.getByRole('link', { name: 'Loading link' });
    expect(loadingLink).not.toHaveAttribute('href');
    expect(loadingLink).toHaveAttribute('aria-disabled', 'true');
    expect(loadingLink).toHaveAttribute('aria-busy', 'true');
    expect(loadingLink).toHaveAttribute('tabindex', '-1');
    await fireEvent.click(loadingLink);
    expect(onclick).not.toHaveBeenCalled();

    await expectNoA11yViolations(container);
  });

  it('forwards rest attributes, onclick, and children snippet', async () => {
    const user = userEvent.setup();
    const onclick = vi.fn();
    const children = createRawSnippet(() => ({
      render: () => '<span>Custom Child</span>'
    }));

    const { container } = render(Button, {
      id: 'cta-button',
      'data-testid': 'primary-cta',
      'data-tour': 'hero-action',
      'aria-label': 'Primary call to action',
      class: 'custom-class',
      onclick,
      children
    });

    const btn = screen.getByTestId('primary-cta');
    expect(btn).toHaveAttribute('id', 'cta-button');
    expect(btn).toHaveAttribute('data-tour', 'hero-action');
    expect(btn).toHaveAttribute('aria-label', 'Primary call to action');
    expect(btn).toHaveClass('ui-btn', 'custom-class');
    expect(btn).toHaveTextContent('Custom Child');

    await user.click(btn);
    expect(onclick).toHaveBeenCalledTimes(1);

    await expectNoA11yViolations(container);
  });
});
