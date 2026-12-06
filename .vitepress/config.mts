import { defineConfig } from 'vitepress'
import { brand, sidebar } from './brand'

const { light, dark } = brand.colors
const brandColors = `
:root { --vp-c-brand-1: ${light.brand1}; --vp-c-brand-2: ${light.brand2}; --vp-c-brand-3: ${light.brand3}; --vp-c-brand-soft: ${light.soft}; }
.dark { --vp-c-brand-1: ${dark.brand1}; --vp-c-brand-2: ${dark.brand2}; --vp-c-brand-3: ${dark.brand3}; --vp-c-brand-soft: ${dark.soft}; }
`

export default defineConfig({
  srcDir: 'articles',
  // Built into dist/help/ so the files sit at the same paths they are served
  // from (meomni.com/help/...); wrangler.jsonc serves dist/.
  outDir: 'dist/help',
  base: brand.base,
  lang: 'en',
  title: brand.title,
  description: brand.description,
  cleanUrls: true,
  sitemap: { hostname: brand.origin + brand.base },
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: brand.base + brand.favicon.replace(/^\//, '') }],
    ['style', {}, brandColors],
  ],
  themeConfig: {
    siteTitle: brand.title,
    logo: brand.logo,
    sidebar,
    search: { provider: 'local' },
    outline: { level: [2, 3] },
  },
})
