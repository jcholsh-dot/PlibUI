import { render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it } from 'vitest';
import StatCard from '../src/lib/components/StatCard.svelte';
import { StatCardPropsSchema } from '../src/lib/schemas/stat-card.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

const iconSnippet = () =>
  createRawSnippet(() => ({
    render: () => '<span aria-hidden="true">★</span>'
  }));

describe('StatCard', () => {
  it('renders label, value, delta, trend, hint, and icon with zero axe violations', async () => {
    const { container } = render(StatCard, {
      props: {
        label: 'Total orders',
        value: '1,248',
        delta: '+12%',
        trend: 'up',
        hint: 'vs last month',
        icon: iconSnippet()
      }
    });
    const el = container.firstElementChild as HTMLElement;
    expect(el).toHaveClass('ui-card', 'ui-stat-card');
    expect(screen.getByText('Total orders')).toHaveClass('ui-stat-card__label');
    expect(screen.getByText('1,248')).toHaveClass('ui-stat-card__value');
    expect(screen.getByText('+12%')).toHaveClass('ui-stat-card__trend--up');
    expect(screen.getByText('vs last month')).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it('supports numeric values, down/flat trends, and forwards rest attributes', () => {
    render(StatCard, {
      props: {
        label: 'Latency',
        value: 42,
        delta: '-3ms',
        trend: 'down',
        class: 'custom-stat',
        id: 'latency-stat',
        'data-testid': 'stat-el',
        'data-tour': 'stat-step',
        'aria-label': 'Latency statistic'
      }
    });
    const el = screen.getByTestId('stat-el');
    expect(el).toHaveClass('ui-card', 'ui-stat-card', 'custom-stat');
    expect(el).toHaveAttribute('id', 'latency-stat');
    expect(el).toHaveAttribute('data-tour', 'stat-step');
    expect(el).toHaveAttribute('aria-label', 'Latency statistic');
    expect(screen.getByText('42')).toHaveClass('ui-stat-card__value');
    expect(screen.getByText('-3ms')).toHaveClass('ui-stat-card__trend--down');
  });

  it('omits meta wrapper when delta and hint are absent', () => {
    const { container } = render(StatCard, {
      props: {
        label: 'Open tasks',
        value: 7
      }
    });
    expect(container.querySelector('.ui-stat-card__meta')).toBeNull();
  });

  it('validates StatCardPropsSchema', () => {
    expect(
      StatCardPropsSchema.parse({
        label: 'Revenue',
        value: 9500,
        delta: '0%',
        trend: 'flat',
        hint: 'unchanged'
      })
    ).toEqual({
      label: 'Revenue',
      value: 9500,
      delta: '0%',
      trend: 'flat',
      hint: 'unchanged'
    });
    expect(() => StatCardPropsSchema.parse({ label: 'Missing value' })).toThrow();
    expect(() =>
      StatCardPropsSchema.parse({ label: 'Rate', value: '5%', trend: 'sideways' })
    ).toThrow();
  });
});
