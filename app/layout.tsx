import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { Provider } from '@/components/provider';
import { brand } from '@/lib/brand';
import { cn } from '@/lib/utils';
import './global.css';

// shadcn's default font.
const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  metadataBase: new URL(brand.origin),
  title: { default: brand.title, template: `%s | ${brand.title}` },
  description: brand.description,
  icons: { icon: brand.base + brand.logo },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={cn('font-sans', geist.variable)} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
