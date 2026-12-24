import { type Library } from '@openuidev/svelte-lang';
import { CATALOG_ENTRIES } from './catalog-meta.js';
import { OPENUI_EXCLUSIONS } from './exclusions.js';
export interface CreatePlibUILibraryOptions {
    root?: string;
}
/**
 * Create an OpenUI Lang component library backed by all 24 PlibUI primitives.
 * Optional subpath export (`plibui/openui`); core `plibui` never imports `@openuidev/*`.
 */
export declare function createPlibUILibrary(options?: CreatePlibUILibraryOptions): Required<Library>;
export { CATALOG_ENTRIES, OPENUI_EXCLUSIONS };
export * from './schemas.js';
