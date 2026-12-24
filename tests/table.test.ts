import { render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import Table from '../src/lib/components/Table.svelte';
import { TableColumnSchema, TablePropsSchema } from '../src/lib/schemas/table.js';
import { expectNoA11yViolations } from './helpers/a11y.js';

describe('table schemas', () => {
  it('parses valid table schemas and rejects invalid shapes', () => {
    const column = TableColumnSchema.parse({ key: 'amount', label: 'Amount', align: 'right' });
    expect(column.align).toBe('right');

    const parsed = TablePropsSchema.parse({
      caption: 'Invoices',
      columns: [
        { key: 'name', label: 'Name' },
        { key: 'amount', label: 'Amount', align: 'right' },
        { key: 'paid', label: 'Paid', align: 'center' }
      ],
      rows: [
        { name: 'Invoice #101', amount: 120, paid: true },
        { name: 'Invoice #102', amount: null, paid: false }
      ],
      striped: true,
      compact: true,
      emptyText: 'No invoices.'
    });
    expect(parsed.rows).toHaveLength(2);
    expect(() => TableColumnSchema.parse({ key: 'a', label: 'A', align: 'justify' })).toThrow();
    expect(() => TablePropsSchema.parse({ columns: [], rows: [{ bad: {} }] })).toThrow();
  });
});

describe('Table', () => {
  const columns = [
    { key: 'item', label: 'Item' },
    { key: 'qty', label: 'Qty', align: 'center' as const },
    { key: 'total', label: 'Total', align: 'right' as const }
  ];

  it('renders caption, scoped headers, aligned cells, modifiers, and forwards rest attributes', async () => {
    const { container } = render(Table, {
      props: {
        caption: 'Order summary',
        columns,
        rows: [
          { item: 'Notebook', qty: 2, total: 24.5 },
          { item: 'Pen set', qty: null, total: 12 }
        ],
        striped: true,
        compact: true,
        id: 'orders-table',
        'data-testid': 'orders-table',
        'data-tour': 'orders',
        'aria-label': 'Order summary'
      }
    });

    const table = screen.getByTestId('orders-table');
    expect(table.tagName).toBe('TABLE');
    expect(table.classList.contains('ui-table')).toBe(true);
    expect(table.classList.contains('ui-table--striped')).toBe(true);
    expect(table.classList.contains('ui-table--compact')).toBe(true);
    expect(table.getAttribute('id')).toBe('orders-table');
    expect(table.getAttribute('data-tour')).toBe('orders');
    expect(table.getAttribute('aria-label')).toBe('Order summary');

    expect(container.querySelector('caption.ui-table__caption')?.textContent).toBe('Order summary');

    const headers = Array.from(container.querySelectorAll('thead th'));
    expect(headers).toHaveLength(3);
    expect(headers.every((th) => th.getAttribute('scope') === 'col')).toBe(true);
    expect(headers[1]?.classList.contains('ui-table__cell--center')).toBe(true);
    expect(headers[2]?.classList.contains('ui-table__cell--right')).toBe(true);

    const cells = Array.from(container.querySelectorAll('tbody td'));
    expect(cells[1]?.classList.contains('ui-table__cell--center')).toBe(true);
    expect(cells[2]?.classList.contains('ui-table__cell--right')).toBe(true);
    expect(cells[4]?.textContent).toBe('—');

    await expectNoA11yViolations(container);
  });

  it('renders empty state row spanning all columns', async () => {
    const { container } = render(Table, {
      props: {
        columns,
        rows: [],
        emptyText: 'Nothing here yet.'
      }
    });

    const emptyCell = container.querySelector('td.ui-table__empty');
    expect(emptyCell?.textContent?.trim()).toBe('Nothing here yet.');
    expect(emptyCell?.getAttribute('colspan')).toBe('3');

    await expectNoA11yViolations(container);
  });

  it('uses default empty text and colspan of 1 when there are no columns', async () => {
    const { container } = render(Table, {
      props: {
        columns: [],
        rows: []
      }
    });

    const emptyCell = container.querySelector('td.ui-table__empty');
    expect(emptyCell?.textContent?.trim()).toBe('No records to display.');
    expect(emptyCell?.getAttribute('colspan')).toBe('1');
  });
});
