import { loader } from 'fumadocs-core/source';
import { defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';

// Articles are the .mdx files in articles/. A file's name is its address:
// articles/smartmarks.mdx is meomni.com/help/smartmarks. The sidebar order and
// groups come from articles/meta.json.
const articles = defineDocs({
  dir: 'articles',
  docs: { schema: pageSchema },
  meta: { schema: metaSchema },
});

export const source = loader({
  baseUrl: '/',
  source: articles.toFumadocsSource(),
});
