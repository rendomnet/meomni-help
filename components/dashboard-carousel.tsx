'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { brand } from '@/lib/brand';
import { cn } from '@/lib/utils';

// The front page's hero: Meomni's new tab in each of its presets, as a strip
// of slides that moves sideways. The current slide sits in the middle with its
// neighbours peeking in at the edges. Swipe, scroll with a trackpad, drag with the
// mouse, use the arrows, or let it advance on its own (paused while hovered, and
// off when the reader asks for reduced motion).
// Screens are public/screens/<name>-light|dark.webp.

// Every preset in Settings › Presets (Kraken's apps/meomni/data/appearance-presets.ts),
// shot by screenshots/shots.mjs as preset-<id>.
const slides: { label: string; shot: string; caption: string; href: string }[] = [
  { label: 'Timeline', shot: 'preset-timeline', caption: 'Widgets, a timeline of days and your tasks.', href: '/appearance' },
  { label: 'Speed Dial', shot: 'preset-speedDial', caption: 'Your sites over a living aquarium.', href: '/appearance' },
  { label: 'Cyberpunk', shot: 'preset-cyberpunk', caption: 'A neon city, the week and your tasks.', href: '/appearance' },
  { label: 'Space', shot: 'preset-space', caption: 'Widgets and your day under the moon.', href: '/appearance' },
  { label: 'Plus', shot: 'preset-plus', caption: 'A big clock, the week and your tasks.', href: '/appearance' },
  { label: 'Digital', shot: 'preset-digital', caption: 'A large clock, the date and the week.', href: '/appearance' },
  { label: 'Matrix', shot: 'preset-matrix', caption: 'Your sites in falling code.', href: '/appearance' },
  { label: 'Commander', shot: 'preset-commander', caption: 'A quiet calendar in a terminal’s colours.', href: '/appearance' },
  { label: 'Clock', shot: 'preset-clock', caption: 'An analogue clock, the date and the week.', href: '/appearance' },
  { label: 'Balanced', shot: 'preset-balanced', caption: 'A light page with an analogue clock.', href: '/appearance' },
];

const INTERVAL = 5000;

export function DashboardCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  /** Scroll the strip so slide `to` is centred. */
  const go = useCallback((to: number) => {
    const el = track.current;
    if (!el) return;
    const i = (to + slides.length) % slides.length;
    const slide = el.children[i] as HTMLElement;
    el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.clientWidth) / 2, behavior: 'smooth' });
  }, []);

  // The current slide is the one nearest the middle of the strip.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const middle = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestDistance = Infinity;
      Array.from(el.children).forEach((child, i) => {
        const c = child as HTMLElement;
        const d = Math.abs(c.offsetLeft + c.clientWidth / 2 - middle);
        if (d < bestDistance) [best, bestDistance] = [i, d];
      });
      setIndex(best);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setStill(query.matches);
    const onChange = () => setStill(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (paused || still) return;
    const timer = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(timer);
  }, [index, paused, still, go]);

  const slide = slides[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Meomni's new tab"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(index + 1);
        if (e.key === 'ArrowLeft') go(index - 1);
      }}
    >
      <div className="relative">
        {/* The strip. Side padding lets the first and last slides reach the middle. */}
        <div
          ref={track}
          tabIndex={0}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-[11%] py-4 outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => {
            if (e.pointerType !== 'mouse') return; // touch and trackpads scroll natively
            const el = track.current!;
            drag.current = { x: e.clientX, left: el.scrollLeft, moved: false };
            el.style.scrollSnapType = 'none';
            el.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d) return;
            const dx = e.clientX - d.x;
            if (Math.abs(dx) > 4) d.moved = true;
            track.current!.scrollLeft = d.left - dx;
          }}
          onPointerUp={(e) => {
            const d = drag.current;
            if (!d) return;
            drag.current = null;
            const el = track.current!;
            el.style.scrollSnapType = '';
            const dx = e.clientX - d.x;
            // A short flick is enough to move one slide.
            go(Math.abs(dx) > 60 ? index + (dx < 0 ? 1 : -1) : index);
          }}
        >
          {slides.map((s, i) => (
            <div
              key={s.shot}
              aria-hidden={i !== index}
              onClick={() => i !== index && go(i)}
              className={cn(
                'w-[78%] shrink-0 snap-center transition duration-500 ease-out',
                i === index ? 'scale-100 opacity-100' : 'scale-[0.92] cursor-pointer opacity-50 hover:opacity-75',
              )}
            >
              <div className="aspect-video select-none overflow-hidden rounded-xl border bg-fd-muted shadow-xl shadow-fd-primary/10">
                <img src={`${brand.base}/screens/${s.shot}-light.webp`} alt={`The new tab with the ${s.label} preset`} draggable={false} loading={i < 2 ? 'eager' : 'lazy'} className="size-full object-cover dark:hidden" />
                <img src={`${brand.base}/screens/${s.shot}-dark.webp`} alt={`The new tab with the ${s.label} preset`} draggable={false} loading={i < 2 ? 'eager' : 'lazy'} className="hidden size-full object-cover dark:block" />
              </div>
            </div>
          ))}
        </div>

        {/* Soft edges so the peeking slides fade into the page */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-[8%] bg-gradient-to-r from-fd-background to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-[8%] bg-gradient-to-l from-fd-background to-transparent" />

        {(
          [
            ['Previous', -1, 'left-[4%]', ChevronLeft],
            ['Next', 1, 'right-[4%]', ChevronRight],
          ] as const
        ).map(([label, step, side, Icon]) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            onClick={() => go(index + step)}
            className={cn(
              'absolute top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border bg-fd-background/90 text-fd-foreground shadow-lg backdrop-blur transition hover:scale-105',
              side,
            )}
          >
            <Icon className="size-5" />
          </button>
        ))}
      </div>

      {/* Where you are: a dot per slide, and the current one's name */}
      <div className="mt-2 flex flex-col items-center gap-3">
        <div className="flex items-center gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.shot}
              type="button"
              aria-label={s.label}
              aria-current={i === index}
              onClick={() => go(i)}
              className={cn('h-1.5 rounded-full transition-all', i === index ? 'w-6 bg-fd-primary' : 'w-1.5 bg-fd-foreground/20 hover:bg-fd-foreground/40')}
            />
          ))}
        </div>
        <Link href={slide.href} aria-live="polite" className="text-center text-sm text-fd-muted-foreground hover:text-fd-primary">
          <span className="font-medium text-fd-foreground">{slide.label} preset</span> · {slide.caption}
        </Link>
      </div>
    </section>
  );
}
