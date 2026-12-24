import type { ZodObject } from 'zod';
export type CatalogCategory = 'Layout' | 'Surfaces' | 'Actions' | 'Indicators' | 'Forms' | 'Data' | 'Navigation' | 'Overlays';
export interface CatalogEntry {
    name: string;
    category: CatalogCategory;
    foundation: 'pure-svelte' | 'bits-ui';
    description: string;
    hasChildren: boolean;
    schema: ZodObject;
    example: string;
}
export declare const CATALOG_ENTRIES: CatalogEntry[];
