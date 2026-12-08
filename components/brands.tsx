import type { ReactNode } from 'react';
import { brand } from '@/lib/brand';
import { cn } from '@/lib/utils';

// The services Meomni connects to, drawn with the app's own logos (public/brands/,
// copied from Kraken's packages/core-js/public/images/brands). Articles name a
// service with <Brand name="google">Google</Brand>.

type Logo =
  | 'meomni' | 'google' | 'google-calendar' | 'google-tasks'
  | 'microsoft' | 'microsoft-calendar' | 'microsoft-todo' | 'todoist' | 'ticktick';

/** A service's logo, at the size of the text around it unless `className` says otherwise. */
export function Logo({ name, className }: { name: Logo; className?: string }) {
  return <img src={`${brand.base}/brands/${name}.svg`} alt="" aria-hidden className={cn('not-prose inline-block size-[1.15em] shrink-0 object-contain', className)} />;
}

/** A service named in a sentence: its logo, then its name in bold. */
export function Brand({ name, children }: { name: Logo; children: ReactNode }) {
  return (
    <span className="inline-flex items-baseline gap-[0.3em] whitespace-nowrap font-medium text-fd-foreground">
      <Logo name={name} className="m-0 self-center" />
      {children}
    </span>
  );
}
