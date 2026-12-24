import { render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it } from 'vitest';
import Badge from '../src/lib/components/Badge.svelte';
import Pill from '../src/lib/components/Pill.svelte';
import { BadgePropsSchema } from '../src/lib/schemas/badge.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

describe('BadgePropsSchema', () => {
  it('validates badge props and rejects missing label or invalid tone', () => {
    expect(
      BadgePropsSchema.parse({
        label: 'Active',
        tone: 'success',
        pill: true,
        outline: false,
        dot: true
      })
    ).toEqual({
      label: 'Active',
      tone: 'success',
      pill: true,
      outline: false,
      dot: true
    });

    expect(BadgePropsSchema.safeParse({}).success).toBe(false);
    expect(BadgePropsSchema.safeParse({ label: 'Bad', tone: 'purple' }).success).toBe(false);
  });
});

describe('Badge and Pill', () => {
  it('renders tone, outline, pill, and dot modifiers', async () => {
    const { container, rerender } = render(Badge, { label: 'Draft' });
    const badge = screen.getByText('Draft');
    expect(badge).toHaveClass('ui-badge', 'ui-badge--neutral');
    expect(container.querySelector('.ui-badge__dot')).not.toBeInTheDocument();

    for (const tone of ['primary', 'success', 'warning', 'danger', 'info'] as const) {
      await rerender({ label: 'Status', tone, dot: true, pill: true });
      const el = screen.getByText('Status');
      expect(el).toHaveClass('ui-badge', `ui-badge--${tone}`, 'ui-badge--pill');
      const dot = el.querySelector('.ui-badge__dot');
      expect(dot).toBeInTheDocument();
      expect(dot).toHaveAttribute('aria-hidden', 'true');
    }

    await rerender({ label: 'Outlined', tone: 'danger', outline: true, pill: false, dot: false });
    const outlined = screen.getByText('Outlined');
    expect(outlined).toHaveClass('ui-badge', 'ui-badge--outline');
    expect(outlined).not.toHaveClass('ui-badge--danger');

    await expectNoA11yViolations(container);
  });

  it('forwards rest attributes and children snippet on Badge and Pill', async () => {
    const children = createRawSnippet(() => ({
      render: () => '<strong>Priority</strong>'
    }));

    const { container } = render(Badge, {
      id: 'status-badge',
      role: 'status',
      'data-testid': 'badge-item',
      'data-tour': 'status-indicator',
      'aria-label': 'Priority status',
      class: 'extra',
      children
    });

    const el = screen.getByTestId('badge-item');
    expect(el).toHaveAttribute('id', 'status-badge');
    expect(el).toHaveAttribute('data-tour', 'status-indicator');
    expect(el).toHaveAttribute('aria-label', 'Priority status');
    expect(el).toHaveClass('ui-badge', 'extra');
    expect(el).toHaveTextContent('Priority');

    const pillResult = render(Pill, {
      label: 'Beta',
      tone: 'info',
      dot: true,
      id: 'beta-pill',
      role: 'status',
      'data-testid': 'pill-item',
      'data-tour': 'beta-tag',
      'aria-label': 'Beta tag'
    });
    const pill = screen.getByTestId('pill-item');
    expect(pill).toHaveAttribute('id', 'beta-pill');
    expect(pill).toHaveAttribute('data-tour', 'beta-tag');
    expect(pill).toHaveAttribute('aria-label', 'Beta tag');
    expect(pill).toHaveClass('ui-badge', 'ui-badge--info', 'ui-badge--pill');
    expect(pill.querySelector('.ui-badge__dot')).toBeInTheDocument();

    await expectNoA11yViolations(container);
    await expectNoA11yViolations(pillResult.container);
  });
});
