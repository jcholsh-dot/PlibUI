<script lang="ts">
  import type { HTMLTableAttributes } from 'svelte/elements';
  import type { TableColumn } from '../schemas/table.js';
  import { cn } from '../utils/cn.js';

  type TableCellValue = string | number | boolean | null | undefined;

  interface Props extends HTMLTableAttributes {
    caption?: string;
    columns: TableColumn[];
    rows: Array<Record<string, TableCellValue>>;
    striped?: boolean;
    compact?: boolean;
    emptyText?: string;
    class?: string;
  }

  let {
    caption,
    columns,
    rows,
    striped = false,
    compact = false,
    emptyText = 'No records to display.',
    class: className,
    ...rest
  }: Props = $props();

  function alignClass(align: TableColumn['align']): string | undefined {
    if (align === 'right') return 'ui-table__cell--right';
    if (align === 'center') return 'ui-table__cell--center';
    return undefined;
  }

  function formatCell(value: TableCellValue): string {
    if (value === null || value === undefined) return '—';
    return String(value);
  }
</script>

<div class="ui-table-wrap">
  <table
    class={cn(
      'ui-table',
      striped && 'ui-table--striped',
      compact && 'ui-table--compact',
      className
    )}
    {...rest}
  >
    {#if caption}
      <caption class="ui-table__caption">{caption}</caption>
    {/if}
    <thead>
      <tr>
        {#each columns as column (column.key)}
          <th scope="col" class={alignClass(column.align)}>{column.label}</th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#if rows.length === 0}
        <tr>
          <td class="ui-table__empty" colspan={Math.max(columns.length, 1)}>
            {emptyText}
          </td>
        </tr>
      {:else}
        {#each rows as row, rowIndex (rowIndex)}
          <tr>
            {#each columns as column (column.key)}
              <td class={alignClass(column.align)}>{formatCell(row[column.key])}</td>
            {/each}
          </tr>
        {/each}
      {/if}
    </tbody>
  </table>
</div>
