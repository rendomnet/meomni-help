import type { Metadata } from 'next';
import { Geist, Instrument_Serif } from 'next/font/google';
import { Provider } from '@/components/provider';
import { brand } from '@/lib/brand';
import { cn } from '@/lib/utils';
import './global.css';

// shadcn's default font.
const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });
// Display headings on the front page.
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-instrument' });

export const metadata: Metadata = {
  metadataBase: new URL(brand.origin),
  title: { default: brand.title, template: `%s | ${brand.title}` },
  description: brand.description,
  icons: { icon: brand.base + brand.logo },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={cn('font-sans', geist.variable, serif.variable)} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
