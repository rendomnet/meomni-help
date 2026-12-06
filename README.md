# Meomni Help

The source of Meomni's online help at `meomni.com/help`: Markdown articles and the VitePress site that publishes them. User help only; developer documentation stays with the code it describes.

Status: Live at `meomni.com/help` since 2026-12-06 (Worker `meomni-help`, route `meomni.com/help*`). Builds on push are not connected yet (owner): until then, publish with `pnpm run deploy`.

Repository: [rendomnet/meomni-help](https://github.com/rendomnet/meomni-help) (public).

## Goal

Meomni's help lives online instead of inside the extension. An article changes without an extension release, search engines find it, and it can cover all of Meomni. The extension's help buttons open the matching article in a browser tab; that side is specified in the Kraken monorepo (`apps/meomni/docs/tasks/online-help.md`).

## Decisions (agreed with the user, 2026-12-06)

- **Tool: VitePress.** Free and open source, Vue and Vite like Meomni itself, with an article layout, sidebar and search built in. It pre-renders every article to plain HTML, so search engines read the page. Considered and passed over: GitBook (free plan publishes only on `gitbook.io`; `meomni.com` costs $65 a site a month), Mintlify's free plan, help-desk knowledge bases (vendor subdomain or page caps), self-hosted wikis such as BookStack and Wiki.js (a server and database to pay for and maintain).
- **Articles are Markdown files** in `articles/` (VitePress `srcDir`). A web editor (Decap CMS, a page that commits the same Markdown to GitHub) can be added later without changing the site.
- **This folder is its own Git repository**, `rendomnet/meomni-help` on GitHub (public), beside the other Meomni repositories in `<projects-root>/meomni/`. Named for what it is, user help at `meomni.com/help`, like the Worker; the local folder stays `documentation/`.
- **Publishing.** Cloudflare builds the repository on every push and serves it as a Worker with static assets, the way gamekraken.com is served. The site is built from the repository, never read from GitHub by the visitor's browser.
- **Address: `meomni.com/help`** (VitePress `base: '/help/'`). A folder on the main domain, not a `help.` subdomain, so the articles build up `meomni.com` in search results. `meomni.com` is on the owner's Cloudflare account and today redirects every address (301) to `rendom.net/meomni`; a route sends `meomni.com/help*` to this site and every other address keeps redirecting until Meomni has a home page.
- **Article addresses are permanent:** short, one name per topic (`meomni.com/help/smartmarks`), independent of how the sidebar groups them. The extension links to them, so an address never changes once published. A translated article goes under a language folder (`/help/de/smartmarks`), later.
- **Search: VitePress's built-in local search**, which runs in the reader's browser: free, instant, no account. Algolia DocSearch is not needed at this size.
- **Look.** VitePress's own theme with Meomni's name, logo and colours (from the Meomni icon) set on it; the font is VitePress's default, Inter.
- **Kraken help, later.** Everything Meomni-specific (name, logo, colours, domain, the article list) is kept in one settings file, so the layout, search and article page stay product-neutral. When Kraken help starts, that neutral part moves into a shared theme package used by both help sites; it is not built before then.

## The Site

- Home (`meomni.com/help`): what Meomni is in one line, and the topics.
- One article per feature, grouped in the sidebar by area (Smartmarks, Tasks, Calendar, Chat, Listen, New tab, …). The first release has the Smartmarks article (`articles/smartmarks.md`, written from the Kraken spec `smartmarks-add-from-page.md`); others follow as their screens ship.
- Search over every article from the top of every page.

Not in scope yet: a Meomni home page at `meomni.com`, the web editor, translations, the shared Kraken help theme.

## Writing and Publishing an Article

```bash
pnpm install        # once
pnpm dev            # live preview at http://localhost:5173/help/
pnpm build          # production build into dist/help/, fails on a dead link
pnpm run deploy     # build and deploy by hand (needs `wrangler login`)
```

1. **Write.** An article is a Markdown file in `articles/`. Its file name is its address: `articles/smartmarks.md` is `meomni.com/help/smartmarks`. Start it with one `# Title`; `##` headings make the outline on the right. Images go in `articles/public/` and are written `/name.png`.
2. **List it.** A new article needs a line in the sidebar in `.vitepress/brand.ts`, or it is reachable only by its address.
3. **Never rename or move a published article.** The extension links to it. If one must move, keep a redirect from its old address.
4. **Publish.** Commit and push to `main`. Cloudflare builds and deploys in about a minute. A failed build changes nothing: the last good version stays live. Until builds on push are connected (Publishing Setup, step 2), also run `pnpm run deploy`.

Files: `articles/` holds the articles and the home page (`index.md`); `.vitepress/brand.ts` holds everything Meomni-specific (name, logo, colours, address, sidebar); `.vitepress/config.mts` and `.vitepress/theme/` are product-neutral; `wrangler.jsonc` is the Cloudflare Worker: it serves `dist/` and holds the `meomni.com/help*` route, so the route is deployed with the site. The `workers.dev` address is off, so the site has one address.

## Publishing Setup

Done from the command line (`gh`, `wrangler`), 2026-12-06:

- GitHub repository `rendomnet/meomni-help` created and `main` pushed.
- Worker `meomni-help` deployed with `wrangler deploy`, route `meomni.com/help*` on the `meomni.com` zone.

Done by the owner in the Cloudflare dashboard, 2026-12-06:

- **`/help` let through the redirect.** Cloudflare runs Redirect Rules before Workers, so both Single Redirects in the `meomni.com` zone (one named "To rendom.net") use `(http.host eq "meomni.com" and not starts_with(http.request.uri.path, "/help"))`, static 301 to `https://rendom.net/meomni`. A new redirect rule on this zone needs the same exception, or it takes the help site down. To see which rule catches an address: Account home › Trace.

Left for the owner, in the Cloudflare dashboard (the CLI's token cannot do it):

- **Build on every push.** Workers & Pages › `meomni-help` › Settings › Build › Connect, and pick `rendomnet/meomni-help`, branch `main`. Build command `pnpm build`, deploy command `npx wrangler deploy`. Cloudflare's builder must run pnpm 12 (`packageManager` in `package.json`); if the first build fails on pnpm, that is why.

## Checklist

- [x] GitHub repository `rendomnet/meomni-help` (public), pushed.
- [x] Worker `meomni-help` deployed.
- [ ] Owner connects the repository to the Worker for builds on push.
- [x] VitePress site with `srcDir: 'articles'`, `base: '/help/'`, Meomni brand settings in one file, built-in search, and a section in this README on writing and publishing an article.
- [x] Home and the Smartmarks article.
- [x] Cloudflare route `meomni.com/help*` to the Worker.
- [x] Owner excludes `/help` from the `meomni.com` redirect rules; the rest of `meomni.com` keeps redirecting.

## Verification

- A production build runs locally with no errors. (Checked 2026-12-06, also served through `wrangler dev` and on the Worker's `workers.dev` address.)
- `meomni.com/help/smartmarks` serves complete HTML, readable with JavaScript off.
- Search finds the Smartmarks article.
- `meomni.com` itself still redirects to `rendom.net/meomni`.

All four checked live 2026-12-06: `/help/` and `/help/smartmarks` 200 with the article's text in the HTML, an unknown article 404, the sitemap lists both pages, search for "preferred folders" finds the Smartmarks article, `/` and other addresses 301 to `rendom.net/meomni`.
