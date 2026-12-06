import { source } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';

// Built once into a static search index; search runs in the reader's browser.
export const revalidate = false;

export const { staticGET: GET } = createFromSource(source, { language: 'english' });
