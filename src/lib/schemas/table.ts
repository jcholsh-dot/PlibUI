import { z } from 'zod';

export const TableColumnSchema = z
  .object({
    key: z.string().describe('Property key used to read cell values from each row record.'),
    label: z.string().describe('Header label displayed for the column.'),
    align: z
      .enum(['left', 'center', 'right'])
      .optional()
      .describe('Horizontal alignment applied to header and body cells in the column.')
  })
  .describe('Column definition for the Table primitive.');

export const TablePropsSchema = z
  .object({
    caption: z.string().optional().describe('Optional accessible caption rendered above the table.'),
    columns: z.array(TableColumnSchema).describe('Ordered list of column definitions.'),
    rows: z
      .array(z.record(z.string(), z.union([z.string(), z.number(), z.boolean(), z.null()])))
      .describe('Row records keyed by column key with primitive cell values.'),
    striped: z.boolean().optional().describe('Applies alternating row striping when true.'),
    compact: z.boolean().optional().describe('Reduces cell padding for denser tables when true.'),
    emptyText: z
      .string()
      .optional()
      .describe('Message shown inside the empty row when there are no records.')
  })
  .describe('Props schema for the Table primitive.');

export type TableColumn = z.infer<typeof TableColumnSchema>;
export type TableProps = z.infer<typeof TablePropsSchema>;
