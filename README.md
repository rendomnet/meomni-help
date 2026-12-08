# Meomni Help

The source of Meomni's online help at `meomni.com/help`: Markdown articles and the Fumadocs site that publishes them. User help only; developer documentation stays with the code it describes.

Status: Live at `meomni.com/help` since 2026-12-06 (Worker `meomni-help`, route `meomni.com/help*`). Every push to `main` is built and deployed by Cloudflare (connected 2026-12-06).

Repository: [rendomnet/meomni-help](https://github.com/rendomnet/meomni-help) (public).

## Goal

Meomni's help lives online instead of inside the extension. An article changes without an extension release, search engines find it, and it can cover all of Meomni. The extension's help buttons open the matching article in a browser tab; that side is specified in the Kraken monorepo (`apps/meomni/docs/tasks/online-help.md`).

## Decisions (agreed with the user, 2026-12-06)

- **Tool: Fumadocs** (on Next.js, built as static files), since 2026-12-06; the first version used VitePress. Free and open source, built on React, Tailwind CSS v4 and shadcn/ui, so the site looks like shadcn by default and any shadcn component can be used in an article. Article layout, sidebar, search and article components (cards, callouts, tabs, steps) are built in. Every article is pre-rendered to plain HTML, so search engines read the page; Next.js is only the build tool, nothing runs on a server. Chosen over VitePress (Tailwind only with a workaround), Starlight (would need restyling to look like shadcn) and Docusaurus (no Tailwind); Fumadocs is largely one maintainer's project with frequent major versions, the accepted risk. Also passed over: GitBook (free plan publishes only on `gitbook.io`; `meomni.com` costs $65 a site a month), Mintlify's free plan, help-desk knowledge bases (vendor subdomain or page caps), self-hosted wikis such as BookStack and Wiki.js (a server and database to pay for and maintain).
- **Articles are MDX files** (Markdown that can also hold components) in `articles/`. A web editor (Decap CMS, a page that commits the same Markdown to GitHub) can be added later without changing the site.
- **This folder is its own Git repository**, `rendomnet/meomni-help` on GitHub (public), beside the other Meomni repositories in `<projects-root>/meomni/`. Named for what it is, user help at `meomni.com/help`, like the Worker; the local folder stays `documentation/`.
- **Publishing.** Cloudflare builds the repository on every push and serves it as a Worker with static assets, the way gamekraken.com is served. The site is built from the repository, never read from GitHub by the visitor's browser.
- **Address: `meomni.com/help`** (Next.js `basePath: '/help'`). A folder on the main domain, not a `help.` subdomain, so the articles build up `meomni.com` in search results. `meomni.com` is on the owner's Cloudflare account and today redirects every address (301) to `rendom.net/meomni`; a route sends `meomni.com/help*` to this site and every other address keeps redirecting until Meomni has a home page.
- **Article addresses are permanent:** short, one name per topic (`meomni.com/help/smartmarks`), independent of how the sidebar groups them. The extension links to them, so an address never changes once published. A translated article goes under a language folder (`/help/de/smartmarks`), later.
- **Search: Fumadocs's built-in search** (Orama), built into a static index at build time and run in the reader's browser: free, instant, no account. Algolia DocSearch is not needed at this size.
- **Look: shadcn's default theme** (neutral greys, Geist font), which Fumadocs adopts through its shadcn preset, with Meomni's name, logo and blue (from the Meomni icon) set on it. A closer GitBook-style layout may come later.
- **Kraken help, later.** Everything Meomni-specific (name, logo, colours, domain, the article list) is kept in one settings file, so the layout, search and article page stay product-neutral. When Kraken help starts, that neutral part moves into a shared theme package used by both help sites; it is not built before then.

## The Site

- Home (`meomni.com/help`): what Meomni is in one line, and the topics.
- One article per feature, grouped in the sidebar by area. The first release has the Smartmarks article (`articles/smartmarks.mdx`, written from the Kraken spec `smartmarks-add-from-page.md`).
- Articles agreed 2026-12-06, published as first drafts the same day, written from the Meomni app in the Kraken monorepo (`apps/meomni`, its `docs/tasks/` specs); each file starts with a draft note until it is checked against the released extension. The help covers the Chrome extension for now; Meomni also has phone and Mac apps.
  - Get started: `getting-started`, `accounts` (sign-in, connecting task and calendar services).
  - New tab: `home` (the new tab; Modern, Classic, Speed Dial and Minimal layouts; presets), `widgets` (one page, a section per widget), `wallpaper` (one page: Solid, Image, Animated, weather effects).
  - Organize: `omnisearch`, `tasks`, `calendar`, `smartmarks`.
  - Later, as their screens ship: chat, listen, news, notes, focus, assistant, tools, settings, privacy, shortcuts, troubleshooting.
- Headings use the words the extension shows on screen, so a reader can match the article to the screen.
- Search over every article from the top of every page.

Not in scope yet: a Meomni home page at `meomni.com`, the web editor, translations, the shared Kraken help theme.

## Writing and Publishing an Article

```bash
pnpm install        # once
pnpm dev            # live preview at http://localhost:3000/help
pnpm build          # production build into dist/help/
pnpm preview        # serve the build as Cloudflare will, at http://localhost:8787/help/
pnpm run deploy     # build and deploy by hand, only if Cloudflare's build is down (needs `wrangler login`)
```

1. **Write.** An article is an `.mdx` file in `articles/`. Its file name is its address: `articles/smartmarks.mdx` is `meomni.com/help/smartmarks`. Start it with `title` and a one-line `description` and an `icon` (a [Lucide](https://lucide.dev/icons) name, such as `Bookmark`, shown beside it in the sidebar) between `---` lines (see an existing article); `##` headings make the outline on the right. Components such as `<Callout>`, `<Cards>` and `<Card>` work as written. Images go in `public/`.
2. **List it.** A new article needs its file name in `articles/meta.json` (where `---Name---` starts a sidebar group), or it is reachable only by its address.
3. **Never rename or move a published article.** The extension links to it. If one must move, keep a redirect from its old address.
4. **Publish.** Commit and push to `main`. Cloudflare builds and deploys in about a minute. A failed build changes nothing: the last good version stays live.

Files: `articles/` holds the articles, the home page (`index.mdx`) and the sidebar order (`meta.json`); `lib/brand.ts` holds Meomni's name, logo and address, and `app/global.css` its colour (under "Brand"); `app/`, `components/` and the rest of `lib/` are product-neutral; `components/ui/` holds shadcn components, added with `pnpm dlx shadcn@latest add <name>`; `next.config.mjs` sets the static build and the `/help` base path; `wrangler.jsonc` is the Cloudflare Worker: it serves `dist/` and holds the `meomni.com/help*` route, so the route is deployed with the site. The `workers.dev` address is off, so the site has one address.

## Screenshots

Screenshots of Meomni are taken from the real extension with mock data, by the Kraken monorepo's screenshot tool, in both themes:

```bash
cd <projects-root>/kraken/tauri
pnpm screenshots meomni /tasks --surface panel --theme light --scale 2 --out ../../meomni/documentation/public/screens/tasks-light.png
pnpm screenshots meomni /tasks --surface panel --theme dark --scale 2 --out ../../meomni/documentation/public/screens/tasks-dark.png
```

Each image is a pair in `public/screens/`, `<name>-light.png` and `<name>-dark.png`. An article shows it with `<Screenshot name="tasks" panel alt="…" />`: the light image in the light theme, the dark one in the dark theme; `panel` draws a side panel screen at its own width. The mock data lives in `scripts/screenshots/mocks/meomni/` in Kraken; add to it when a screen looks empty.

## Publishing Setup

Done from the command line (`gh`, `wrangler`), 2026-12-06:

- GitHub repository `rendomnet/meomni-help` created and `main` pushed.
- Worker `meomni-help` deployed with `wrangler deploy`, route `meomni.com/help*` on the `meomni.com` zone.

Done by the owner in the Cloudflare dashboard, 2026-12-06:

- **`/help` let through the redirect.** Cloudflare runs Redirect Rules before Workers, so both Single Redirects in the `meomni.com` zone (one named "To rendom.net") use `(http.host eq "meomni.com" and not starts_with(http.request.uri.path, "/help"))`, static 301 to `https://rendom.net/meomni`. A new redirect rule on this zone needs the same exception, or it takes the help site down. To see which rule catches an address: Account home › Trace.

- **Builds on every push.** Workers & Pages › `meomni-help` › Settings › Build is connected to `rendomnet/meomni-help`, production branch `main`. Build command `pnpm run build`, deploy command `npx wrangler deploy`. The builder runs the pnpm version in `package.json` (`packageManager`). A failed build shows in that Worker's Deployments tab and leaves the live site as it was.

## Checklist

- [x] GitHub repository `rendomnet/meomni-help` (public), pushed.
- [x] Worker `meomni-help` deployed.
- [x] Owner connects the repository to the Worker for builds on push.
- [x] VitePress site with `srcDir: 'articles'`, `base: '/help/'`, Meomni brand settings in one file, built-in search, and a section in this README on writing and publishing an article.
- [x] Fumadocs site with shadcn's default look replaces it (live 2026-12-06: addresses, 404, search index and sitemap checked on `meomni.com/help`).
- [x] Home and the Smartmarks article.
- [x] Cloudflare route `meomni.com/help*` to the Worker.
- [x] Owner excludes `/help` from the `meomni.com` redirect rules; the rest of `meomni.com` keeps redirecting.

## Verification

- A production build runs locally with no errors. (Checked 2026-12-06, also served through `wrangler dev` and on the Worker's `workers.dev` address.)
- `meomni.com/help/smartmarks` serves complete HTML, readable with JavaScript off.
- Search finds the Smartmarks article.
- `meomni.com` itself still redirects to `rendom.net/meomni`.

All four checked live 2026-12-06: `/help/` and `/help/smartmarks` 200 with the article's text in the HTML, an unknown article 404, the sitemap lists both pages, search for "preferred folders" finds the Smartmarks article, `/` and other addresses 301 to `rendom.net/meomni`.
