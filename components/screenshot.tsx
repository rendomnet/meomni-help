import { brand } from '@/lib/brand';
import { cn } from '@/lib/utils';

// A screenshot of Meomni in the reader's theme: public/screens/<name>-light.png in the
// light theme, <name>-dark.png in the dark one. Take them with the Kraken monorepo's
// `pnpm screenshots meomni <route> --theme light|dark` (README, Screenshots).
export function Screenshot({
  name,
  alt,
  panel = false,
}: {
  name: string;
  alt: string;
  /** A side panel screen: shown at the panel's width instead of the article's. */
  panel?: boolean;
}) {
  const base = brand.base;
  const frame = cn(
    'not-prose rounded-xl border bg-card shadow-sm',
    panel ? 'mx-auto w-full max-w-[380px]' : 'w-full',
  );
  return (
    <figure className="my-6">
      <img src={`${base}/screens/${name}-light.png`} alt={alt} loading="lazy" className={cn(frame, 'dark:hidden')} />
      <img src={`${base}/screens/${name}-dark.png`} alt={alt} loading="lazy" className={cn(frame, 'hidden dark:block')} />
    </figure>
  );
}
