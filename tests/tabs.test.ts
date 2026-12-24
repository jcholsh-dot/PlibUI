import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import Tabs from '../src/lib/components/Tabs.svelte';
import { TabsPropsSchema, type TabItem } from '../src/lib/schemas/tabs.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

const baseTabs: TabItem[] = [
  { value: 'overview', label: 'Overview', content: 'Summary metrics.' },
  { value: 'details', label: 'Details', content: 'Detailed breakdown.' },
  { value: 'archive', label: 'Archive', content: 'Archived items.', disabled: true }
];

describe('TabsPropsSchema', () => {
  it('validates tab definitions and rejects invalid items', () => {
    expect(
      TabsPropsSchema.parse({
        value: 'overview',
        ariaLabel: 'Section tabs',
        tabs: baseTabs
      })
    ).toEqual({
      value: 'overview',
      ariaLabel: 'Section tabs',
      tabs: baseTabs
    });

    expect(TabsPropsSchema.safeParse({ tabs: [{ value: '', label: 'Empty' }] }).success).toBe(
      false
    );
    expect(TabsPropsSchema.safeParse({}).success).toBe(false);
  });
});

describe('Tabs', () => {
  it('defaults to first tab and switches via click and keyboard arrows', async () => {
    const user = userEvent.setup();
    const onchange = vi.fn();
    const { container } = render(Tabs, {
      tabs: baseTabs,
      ariaLabel: 'Report sections',
      onchange
    });

    const overviewTab = screen.getByRole('tab', { name: 'Overview' });
    const detailsTab = screen.getByRole('tab', { name: 'Details' });
    const archiveTab = screen.getByRole('tab', { name: 'Archive' });

    expect(screen.getByRole('tablist', { name: 'Report sections' })).toHaveClass('ui-tabs__list');
    expect(overviewTab).toHaveAttribute('data-state', 'active');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Summary metrics.');
    expect(archiveTab).toBeDisabled();

    await expectNoA11yViolations(container);

    await user.click(detailsTab);
    expect(onchange).toHaveBeenCalledWith('details');
    expect(detailsTab).toHaveAttribute('data-state', 'active');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Detailed breakdown.');

    detailsTab.focus();
    await user.keyboard('{ArrowLeft}');
    expect(overviewTab).toHaveFocus();
    expect(overviewTab).toHaveAttribute('data-state', 'active');
    expect(onchange).toHaveBeenLastCalledWith('overview');
  });

  it('forwards rest attributes and supports custom panel snippets', async () => {
    const panel = createRawSnippet<[TabItem]>((getTab) => ({
      render: () => `<div data-testid="custom-panel">${getTab().label} view</div>`
    }));

    const { container } = render(Tabs, {
      id: 'workspace-tabs',
      'data-testid': 'tabs-root',
      'data-tour': 'section-tabs',
      'aria-label': 'Workspace switcher',
      class: 'custom-tabs',
      tabs: baseTabs,
      value: 'details',
      ariaLabel: 'Workspace views',
      panel
    });

    const root = screen.getByTestId('tabs-root');
    expect(root).toHaveAttribute('id', 'workspace-tabs');
    expect(root).toHaveAttribute('data-tour', 'section-tabs');
    expect(root).toHaveAttribute('aria-label', 'Workspace switcher');
    expect(root).toHaveClass('ui-tabs', 'custom-tabs');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Details view');

    await expectNoA11yViolations(container);
  });
});
