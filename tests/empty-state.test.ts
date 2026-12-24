import { render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it } from 'vitest';
import EmptyState from '../src/lib/components/EmptyState.svelte';
import { EmptyStatePropsSchema } from '../src/lib/schemas/empty-state.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

describe('EmptyStatePropsSchema', () => {
  it('validates empty state props and rejects missing title', () => {
    expect(
      EmptyStatePropsSchema.parse({
        title: 'No items yet',
        description: 'Create your first item to get started.'
      })
    ).toEqual({
      title: 'No items yet',
      description: 'Create your first item to get started.'
    });

    expect(EmptyStatePropsSchema.parse({ title: 'Empty' })).toEqual({ title: 'Empty' });
    expect(EmptyStatePropsSchema.safeParse({}).success).toBe(false);
  });
});

describe('EmptyState', () => {
  it('renders title, optional description, snippets, and rest attributes', async () => {
    const icon = createRawSnippet(() => ({
      render: () => '<span>?</span>'
    }));
    const actions = createRawSnippet(() => ({
      render: () => '<button type="button">Add item</button>'
    }));
    const children = createRawSnippet(() => ({
      render: () => '<p>Extra hint</p>'
    }));

    const { container } = render(EmptyState, {
      id: 'empty-view',
      role: 'region',
      'data-testid': 'empty-state',
      'data-tour': 'empty-guide',
      'aria-label': 'Empty list notice',
      class: 'custom-empty',
      title: 'Nothing found',
      description: 'Try adjusting your filters.',
      icon,
      actions,
      children
    });

    const root = screen.getByTestId('empty-state');
    expect(root).toHaveAttribute('id', 'empty-view');
    expect(root).toHaveAttribute('data-tour', 'empty-guide');
    expect(root).toHaveAttribute('aria-label', 'Empty list notice');
    expect(root).toHaveClass('ui-empty', 'custom-empty');

    expect(root.querySelector('.ui-empty__icon')).toHaveAttribute('aria-hidden', 'true');
    expect(root.querySelector('.ui-empty__title')).toHaveTextContent('Nothing found');
    expect(root.querySelector('.ui-empty__description')).toHaveTextContent(
      'Try adjusting your filters.'
    );
    expect(root).toHaveTextContent('Extra hint');
    expect(root.querySelector('.ui-empty__actions')).toContainElement(
      screen.getByRole('button', { name: 'Add item' })
    );

    await expectNoA11yViolations(container);
  });

  it('omits optional slots when not provided', async () => {
    const { container } = render(EmptyState, { title: 'No records' });
    expect(container.querySelector('.ui-empty__title')).toHaveTextContent('No records');
    expect(container.querySelector('.ui-empty__icon')).not.toBeInTheDocument();
    expect(container.querySelector('.ui-empty__description')).not.toBeInTheDocument();
    expect(container.querySelector('.ui-empty__actions')).not.toBeInTheDocument();

    await expectNoA11yViolations(container);
  });
});
