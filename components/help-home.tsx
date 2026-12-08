'use client';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Search } from 'lucide-react';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { brand } from '@/lib/brand';
import { DashboardCarousel } from '@/components/dashboard-carousel';
import { cn } from '@/lib/utils';

// The help site's front page (articles/index.mdx): the headline and search over
// Meomni's dashboard in its layouts (a carousel), the first steps, the "essentials" (the page's only cards),
// then every article as a plain index. Only the headline is serif.
// Icons are in public/icons/, drawn with Codex's image_gen.

const art = (name: string) => `${brand.base}/icons/${name}.png`;

const popular: [string, string][] = [
  ['Install Meomni', '/getting-started'],
  ['Connect Google Calendar', '/connections'],
  ['Save a Smartmark', '/smartmarks'],
  ['Side panel will not open', '/troubleshooting'],
];

const essentials: { title: string; text: string; href: string; art: string }[] = [
  { title: 'Smartmarks', text: 'Keep pages with their picture, title and price.', href: '/smartmarks', art: 'smartmarks' },
  { title: 'Tasks', text: 'Meomni, Google, Microsoft, Todoist and TickTick, in one list.', href: '/tasks', art: 'tasks' },
  { title: 'Calendar', text: 'Your days and events from Google Calendar and Outlook.', href: '/calendar', art: 'calendar' },
  { title: 'Chat', text: 'Ask about the page you are reading, or anything else.', href: '/chat', art: 'chat' },
  { title: 'Listen', text: 'Have any page, selection or text read aloud.', href: '/listen', art: 'listen' },
  { title: 'Omnisearch', text: 'Press Alt+K anywhere to find tabs, Smartmarks, tasks and answers.', href: '/omnisearch', art: 'omnisearch' },
];

const index: { title: string; items: [string, string][] }[] = [
  {
    title: 'Get started',
    items: [['Set up Meomni', '/getting-started'], ['The side panel', '/side-panel'], ['Omnisearch', '/omnisearch'], ['Your account', '/accounts'], ['Connected accounts', '/connections']],
  },
  {
    title: 'New tab',
    items: [['Home', '/home'], ['Widgets', '/widgets'], ['Wallpaper', '/wallpaper'], ['Appearance', '/appearance']],
  },
  {
    title: 'Organize',
    items: [['Smartmarks', '/smartmarks'], ['Tasks', '/tasks'], ['Calendar', '/calendar'], ['Notes', '/notes'], ['Focus', '/focus']],
  },
  {
    title: 'AI and the web',
    items: [['Chat', '/chat'], ['Meomni on web pages', '/web-pages'], ['Assistant and chime', '/assistant']],
  },
  {
    title: 'Listen and read',
    items: [['Listen', '/listen'], ['Radio and white noise', '/radio'], ['News', '/news']],
  },
  {
    title: 'Reference',
    items: [['Tools', '/tools'], ['Weather', '/weather'], ['Settings', '/settings'], ['Keyboard shortcuts', '/shortcuts'], ['Meomni Plus', '/plus'], ['Troubleshooting', '/troubleshooting']],
  },
];

const link = 'underline-offset-4 decoration-fd-primary/40 hover:text-fd-primary hover:underline';

function SearchBox() {
  const { setOpenSearch } = useSearchContext();
  return (
    <button
      type="button"
      onClick={() => setOpenSearch(true)}
      className="flex w-full max-w-md items-center gap-3 rounded-full border bg-fd-background px-5 py-3 text-left text-fd-muted-foreground shadow-sm transition hover:border-fd-primary/50"
    >
      <Search className="size-4 shrink-0" />
      <span className="flex-1">Search the help</span>
      <kbd className="hidden rounded border bg-fd-muted px-1.5 py-0.5 font-mono text-xs sm:inline">⌘ K</kbd>
    </button>
  );
}

/** A small-caps label above a section, with a rule running to the edge. */
function Kicker({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.18em] text-fd-muted-foreground">
      <span>{children}</span>
      <span className="h-px flex-1 bg-fd-border" />
    </div>
  );
}

export function HelpHome() {
  return (
    <div className="not-prose">
      {/* Masthead: the headline and search over the dashboard itself */}
      <header>
        <div className="text-xs font-medium uppercase tracking-[0.18em] text-fd-muted-foreground">{brand.title}</div>
        <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl">
          Everything Meomni does, <em className="text-fd-primary">explained.</em>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-fd-muted-foreground">
          Your new tab, Smartmarks, tasks, calendar and AI chat, beside every page in Chrome.
        </p>
        <div className="mt-7">
          <SearchBox />
        </div>
        <p className="mt-4 text-sm text-fd-muted-foreground">
          Popular:{' '}
          {popular.map(([label, href], i) => (
            <span key={href}>
              {i > 0 && ' · '}
              <Link href={href} className={cn(link, 'text-fd-foreground')}>{label}</Link>
            </span>
          ))}
        </p>
        <div className="mt-12">
          <DashboardCarousel />
        </div>
      </header>

      {/* Start here: numbered, not boxed */}
      <section className="mt-14">
        <Kicker>New to Meomni</Kicker>
        <div className="mt-8 grid items-center gap-8 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <img src={art('getting-started')} alt="" className="mx-auto w-full max-w-[240px]" />
          <ol className="space-y-6">
          {[
            ['Add it to Chrome', 'Install Meomni from the Chrome Web Store and pin its button.', '/getting-started#add-it-to-chrome'],
            ['Open the side panel', 'Click the button: your apps open beside the page you are on.', '/side-panel'],
            ['Sign in and connect', 'Bring in your calendars and tasks from Google, Microsoft and more.', '/connections'],
          ].map(([title, text, href], i) => (
            <li key={href}>
              <Link href={href} className="group flex gap-5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-fd-primary/10 text-sm font-semibold text-fd-primary transition group-hover:bg-fd-primary group-hover:text-fd-primary-foreground">{i + 1}</span>
                <span>
                  <span className="block font-medium group-hover:text-fd-primary">{title}</span>
                  <span className="mt-1 block text-sm text-fd-muted-foreground">{text}</span>
                </span>
              </Link>
            </li>
          ))}
          </ol>
        </div>
      </section>

      {/* The essentials: the page's one set of cards */}
      <section className="mt-16">
        <Kicker>The essentials</Kicker>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {essentials.map((item) => (
            <Link key={item.href} href={item.href} className="group flex flex-col overflow-hidden rounded-2xl border bg-fd-card transition hover:-translate-y-0.5 hover:border-fd-primary/40 hover:shadow-lg">
              <div className="flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-b from-fd-muted/70 to-fd-muted/20">
                <img src={art(item.art)} alt="" loading="lazy" className="h-[72%] w-auto object-contain drop-shadow-sm transition duration-300 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <div className="text-lg font-semibold tracking-tight">{item.title}</div>
                <p className="mt-1.5 text-sm text-fd-muted-foreground">{item.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Every article */}
      <section className="mt-20">
        <Kicker>Every article</Kicker>
        <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-3">
          {index.map((group) => (
            <div key={group.title}>
              <h2 className="font-semibold">{group.title}</h2>
              <ul className="mt-2 space-y-1.5 text-sm">
                {group.items.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className={cn(link, 'text-fd-muted-foreground hover:text-fd-primary')}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-20 border-t pt-8">
        <p className="text-lg font-semibold">Still stuck?</p>
        <p className="mt-2 text-fd-muted-foreground">
          Try <Link href="/troubleshooting" className={cn(link, 'text-fd-foreground')}>Troubleshooting</Link>, or write to us by{' '}
          <a href="mailto:rendom.lab@gmail.com?subject=Support%20Meomni" className={cn(link, 'text-fd-foreground')}>email</a>,{' '}
          <a href="https://discord.gg/G3PmKG2QYT" className={cn(link, 'text-fd-foreground')}>Discord</a> or{' '}
          <a href="https://t.me/rendomnet" className={cn(link, 'text-fd-foreground')}>Telegram</a>.
        </p>
      </footer>
    </div>
  );
}
