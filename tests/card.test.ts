import { render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it } from 'vitest';
import Card from '../src/lib/components/Card.svelte';
import { CardPropsSchema } from '../src/lib/schemas/card.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

const snippet = (html: string) =>
  createRawSnippet(() => ({
    render: () => html
  }));

describe('Card', () => {
  it('renders as div by default without title and supports body content', () => {
    const { container } = render(Card, {
      props: {
        children: snippet('<p>Body copy</p>')
      }
    });
    const el = container.firstElementChild as HTMLElement;
    expect(el.tagName).toBe('DIV');
    expect(el).toHaveClass('ui-card');
    expect(screen.getByText('Body copy')).toBeInTheDocument();
  });

  it('renders as article with title, description, header, footer, and snippets', async () => {
    const { container } = render(Card, {
      props: {
        title: 'Summary',
        description: 'Key metrics for this period.',
        header: snippet('<span>Badge</span>'),
        children: snippet('<p>Details</p>'),
        footer: snippet('<button type="button">Save</button>')
      }
    });
    const el = container.firstElementChild as HTMLElement;
    expect(el.tagName).toBe('ARTICLE');
    expect(screen.getByRole('heading', { name: 'Summary' })).toHaveClass('ui-card__title');
    expect(screen.getByText('Key metrics for this period.')).toHaveClass('ui-card__description');
    expect(screen.getByText('Badge')).toBeInTheDocument();
    expect(screen.getByText('Details')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it('applies variant, padding, interactive classes, and rest attributes', () => {
    render(Card, {
      props: {
        variant: 'inset',
        padding: 'lg',
        interactive: true,
        as: 'section',
        class: 'custom-card',
        id: 'summary-card',
        'data-testid': 'card-el',
        'data-tour': 'card-step',
        'aria-label': 'Summary card'
      }
    });
    const el = screen.getByTestId('card-el');
    expect(el.tagName).toBe('SECTION');
    expect(el).toHaveClass('ui-card', 'ui-card--inset', 'ui-card--pad-lg', 'ui-card--interactive', 'custom-card');
    expect(el).toHaveAttribute('id', 'summary-card');
    expect(el).toHaveAttribute('data-tour', 'card-step');
    expect(el).toHaveAttribute('aria-label', 'Summary card');
  });

  it('supports container and flat variants', () => {
    const { container: c1 } = render(Card, { props: { variant: 'container' } });
    expect(c1.firstElementChild).toHaveClass('ui-card', 'ui-card--container');
    const { container: c2 } = render(Card, { props: { variant: 'flat', padding: 'none' } });
    expect(c2.firstElementChild).toHaveClass('ui-card', 'ui-card--flat', 'ui-card--pad-none');
  });

  it('validates CardPropsSchema', () => {
    expect(
      CardPropsSchema.parse({
        title: 'Overview',
        description: 'Monthly summary',
        variant: 'container',
        padding: 'md',
        interactive: true
      })
    ).toEqual({
      title: 'Overview',
      description: 'Monthly summary',
      variant: 'container',
      padding: 'md',
      interactive: true
    });
    expect(() => CardPropsSchema.parse({ variant: 'elevated' })).toThrow();
    expect(() => CardPropsSchema.parse({ padding: 'xl' })).toThrow();
  });
});
