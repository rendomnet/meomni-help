import type { MetadataRoute } from 'next';
import { source } from '@/lib/source';
import { brand } from '@/lib/brand';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return source.getPages().map((page) => ({
    url: brand.origin + brand.base + (page.url === '/' ? '/' : page.url),
  }));
}
