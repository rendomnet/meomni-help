import { source } from '@/lib/source';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { brand } from '@/lib/brand';

export default async function Page(props: PageProps<'/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  // The front page draws its own hero (components/help-home.tsx).
  const home = page.slugs.length === 0;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      {!home && <DocsTitle>{page.data.title}</DocsTitle>}
      {!home && <DocsDescription>{page.data.description}</DocsDescription>}
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    // The home page keeps the site title on its own.
    title: page.slugs.length === 0 ? { absolute: brand.title } : page.data.title,
    description: page.data.description ?? brand.description,
    alternates: { canonical: brand.base + (page.url === '/' ? '/' : page.url) },
  };
}
