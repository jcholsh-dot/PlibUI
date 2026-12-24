import type { HTMLTableAttributes } from 'svelte/elements';
import type { TableColumn } from '../schemas/table.js';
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
declare const Table: import("svelte").Component<Props, {}, "">;
type Table = ReturnType<typeof Table>;
export default Table;
