import { render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it } from 'vitest';
import Grid from '../src/lib/components/Grid.svelte';
import Stack from '../src/lib/components/Stack.svelte';
import { GridPropsSchema, StackPropsSchema } from '../src/lib/schemas/layout.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

const textSnippet = (text: string) =>
  createRawSnippet(() => ({
    render: () => `<span>${text}</span>`
  }));

describe('Stack', () => {
  it('renders defaults and forwards layout classes and custom class', () => {
    const { container } = render(Stack, {
      props: {
        children: textSnippet('Item A')
      }
    });
    const el = container.firstElementChild as HTMLElement;
    expect(el.tagName).toBe('DIV');
    expect(el).toHaveClass('ui-stack', 'ui-gap-4');
    expect(screen.getByText('Item A')).toBeInTheDocument();
  });

  it('applies direction, align, justify, gap, semantic tag, and rest attributes', () => {
    render(Stack, {
      props: {
        as: 'nav',
        direction: 'row-nowrap',
        align: 'center',
        justify: 'between',
        gap: 6,
        class: 'custom-stack',
        id: 'primary-nav',
        'data-testid': 'stack-el',
        'data-tour': 'layout-step',
        'aria-label': 'Primary navigation',
        children: textSnippet('Link')
      }
    });
    const el = screen.getByTestId('stack-el');
    expect(el.tagName).toBe('NAV');
    expect(el).toHaveClass(
      'ui-stack',
      'ui-stack--row-nowrap',
      'ui-stack--align-center',
      'ui-stack--justify-between',
      'ui-gap-6',
      'custom-stack'
    );
    expect(el).toHaveAttribute('id', 'primary-nav');
    expect(el).toHaveAttribute('data-tour', 'layout-step');
    expect(el).toHaveAttribute('aria-label', 'Primary navigation');
  });

  it('supports row wrapping direction and has zero axe violations', async () => {
    const { container } = render(Stack, {
      props: {
        direction: 'row',
        gap: 2,
        children: textSnippet('Wrapped item')
      }
    });
    expect(container.firstElementChild).toHaveClass('ui-stack', 'ui-stack--row', 'ui-gap-2');
    await expectNoA11yViolations(container);
  });

  it('validates StackPropsSchema', () => {
    expect(
      StackPropsSchema.parse({
        direction: 'row',
        gap: 4,
        align: 'center',
        justify: 'between',
        as: 'section'
      })
    ).toEqual({
      direction: 'row',
      gap: 4,
      align: 'center',
      justify: 'between',
      as: 'section'
    });
    expect(() => StackPropsSchema.parse({ gap: 7 })).toThrow();
    expect(() => StackPropsSchema.parse({ as: 'span' })).toThrow();
  });
});

describe('Grid', () => {
  it('applies default column CSS variables and gap class', () => {
    const { container } = render(Grid, {
      props: {
        children: textSnippet('Cell 1')
      }
    });
    const el = container.firstElementChild as HTMLElement;
    expect(el).toHaveClass('ui-grid', 'ui-gap-4');
    expect(el.style.getPropertyValue('--ui-grid-cols')).toBe('2');
    expect(el.style.getPropertyValue('--ui-grid-cols-tablet')).toBe('2');
    expect(el.style.getPropertyValue('--ui-grid-cols-mobile')).toBe('1');
  });

  it('applies responsive column overrides, rest attributes, and has zero axe violations', async () => {
    const { container } = render(Grid, {
      props: {
        cols: 4,
        tabletCols: 2,
        mobileCols: 1,
        gap: 8,
        class: 'custom-grid',
        id: 'metrics-grid',
        'data-testid': 'grid-el',
        'data-tour': 'grid-step',
        'aria-label': 'Metrics grid',
        children: textSnippet('Cell A')
      }
    });
    const el = screen.getByTestId('grid-el');
    expect(el).toHaveClass('ui-grid', 'ui-gap-8', 'custom-grid');
    expect(el.style.getPropertyValue('--ui-grid-cols')).toBe('4');
    expect(el.style.getPropertyValue('--ui-grid-cols-tablet')).toBe('2');
    expect(el.style.getPropertyValue('--ui-grid-cols-mobile')).toBe('1');
    expect(el).toHaveAttribute('id', 'metrics-grid');
    expect(el).toHaveAttribute('data-tour', 'grid-step');
    expect(el).toHaveAttribute('aria-label', 'Metrics grid');
    await expectNoA11yViolations(container);
  });

  it('validates GridPropsSchema', () => {
    expect(
      GridPropsSchema.parse({
        cols: 3,
        tabletCols: 2,
        mobileCols: 1,
        gap: 4
      })
    ).toEqual({
      cols: 3,
      tabletCols: 2,
      mobileCols: 1,
      gap: 4
    });
    expect(() => GridPropsSchema.parse({ cols: 0 })).toThrow();
    expect(() => GridPropsSchema.parse({ gap: 9 })).toThrow();
  });
});
