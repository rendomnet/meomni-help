import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

// Layout pieces for articles.

/** Text (usually steps) beside a side panel screenshot, which stays in view while you read. Stacks on narrow screens. */
export function Split({ aside, children }: { aside: ReactNode; children: ReactNode }) {
  return (
    <div className="my-6 grid items-start gap-x-10 lg:grid-cols-[minmax(0,1fr)_260px]">
      <div className="min-w-0 [&>*:first-child]:mt-0">{children}</div>
      <div className="lg:sticky lg:top-24 [&_figure]:my-0">{aside}</div>
    </div>
  );
}

/** A list of the labels Meomni shows, each with what it means and what to do. */
export function States({ children }: { children: ReactNode }) {
  return <div className="not-prose my-5 space-y-3">{children}</div>;
}

/** One label, drawn as it looks on screen (`tone` is its colour there), and what it means. */
export function State({ label, tone = 'accent', children }: { label: string; tone?: 'accent' | 'warning' | 'muted'; children: ReactNode }) {
  const tones = {
    // Meomni's accent: pink in the light theme, amber in the dark one.
    accent: 'bg-[#d6336c]/10 text-[#c2255c] dark:bg-amber-400/10 dark:text-amber-300',
    warning: 'bg-red-500/10 text-red-700 dark:text-red-400',
    muted: 'bg-fd-muted text-fd-muted-foreground',
  };
  return (
    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-4">
      <span className={cn('w-fit shrink-0 rounded-md px-2 py-0.5 text-sm font-medium sm:w-28 sm:text-center', tones[tone])}>{label}</span>
      <div className="text-fd-muted-foreground [&_strong]:text-fd-foreground">{children}</div>
    </div>
  );
}
