import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  // Plain static files, served by the Cloudflare Worker in wrangler.jsonc.
  output: 'export',
  // Keep in step with brand.base in lib/brand.ts.
  basePath: '/help',
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default withMDX(config);
