# Meomni Help

The source of Meomni's online help at `meomni.com/help`: Markdown articles and the VitePress site that publishes them. User help only; developer documentation stays with the code it describes.

Status: Site built locally 2026-12-06; not yet published (repository and Cloudflare are the owner's step).

## Goal

Meomni's help lives online instead of inside the extension. An article changes without an extension release, search engines find it, and it can cover all of Meomni. The extension's help buttons open the matching article in a browser tab; that side is specified in the Kraken monorepo (`apps/meomni/docs/tasks/online-help.md`).

## Decisions (agreed with the user, 2026-12-06)

- **Tool: VitePress.** Free and open source, Vue and Vite like Meomni itself, with an article layout, sidebar and search built in. It pre-renders every article to plain HTML, so search engines read the page. Considered and passed over: GitBook (free plan publishes only on `gitbook.io`; `meomni.com` costs $65 a site a month), Mintlify's free plan, help-desk knowledge bases (vendor subdomain or page caps), self-hosted wikis such as BookStack and Wiki.js (a server and database to pay for and maintain).
- **Articles are Markdown files** in `articles/` (VitePress `srcDir`). A web editor (Decap CMS, a page that commits the same Markdown to GitHub) can be added later without changing the site.
- **This folder is its own Git repository** on GitHub (proposed `rendomnet/meomni-documentation`, public), beside the other Meomni repositories in `<projects-root>/meomni/`.
- **Publishing.** Cloudflare builds the repository on every push and serves it as a Worker with static assets, the way gamekraken.com is served. The site is built from the repository, never read from GitHub by the visitor's browser.
- **Address: `meomni.com/help`** (VitePress `base: '/help/'`). A folder on the main domain, not a `help.` subdomain, so the articles build up `meomni.com` in search results. `meomni.com` is on the owner's Cloudflare account and today redirects every address (301) to `rendom.net/meomni`; a route sends `meomni.com/help*` to this site and every other address keeps redirecting until Meomni has a home page.
- **Article addresses are permanent:** short, one name per topic (`meomni.com/help/smartmarks`), independent of how the sidebar groups them. The extension links to them, so an address never changes once published. A translated article goes under a language folder (`/help/de/smartmarks`), later.
- **Search: VitePress's built-in local search**, which runs in the reader's browser: free, instant, no account. Algolia DocSearch is not needed at this size.
- **Look.** VitePress's own theme with Meomni's name, logo, colours and font set on it.
- **Kraken help, later.** Everything Meomni-specific (name, logo, colours, domain, the article list) is kept in one settings file, so the layout, search and article page stay product-neutral. When Kraken help starts, that neutral part moves into a shared theme package used by both help sites; it is not built before then.

## The Site

- Home (`meomni.com/help`): what Meomni is in one line, and the topics.
- One article per feature, grouped in the sidebar by area (Smartmarks, Tasks, Calendar, Chat, Listen, New tab, …). The first release has the Smartmarks article (draft in `articles/smartmarks.md`); others follow as their screens ship.
- Search over every article from the top of every page.

Not in scope yet: a Meomni home page at `meomni.com`, the web editor, translations, the shared Kraken help theme.

## Writing and Publishing an Article

```bash
pnpm install        # once
pnpm dev            # live preview at http://localhost:5173/help/
pnpm build          # production build into dist/help/, fails on a dead link
```

1. **Write.** An article is a Markdown file in `articles/`. Its file name is its address: `articles/smartmarks.md` is `meomni.com/help/smartmarks`. Start it with one `# Title`; `##` headings make the outline on the right. Images go in `articles/public/` and are written `/name.png`.
2. **List it.** A new article needs a line in the sidebar in `.vitepress/brand.ts`, or it is reachable only by its address.
3. **Never rename or move a published article.** The extension links to it. If one must move, keep a redirect from its old address.
4. **Publish.** Commit and push to `main`. Cloudflare builds and deploys in about a minute. A failed build changes nothing: the last good version stays live.

Files: `articles/` holds the articles and the home page (`index.md`); `.vitepress/brand.ts` holds everything Meomni-specific (name, logo, colours, address, sidebar); `.vitepress/config.mts` and `.vitepress/theme/` are product-neutral; `wrangler.jsonc` tells Cloudflare to serve `dist/`.

## Publishing Setup (owner, once)

1. Create the GitHub repository and push this one to it.
2. Cloudflare › Workers & Pages › Create › Import a repository, and pick it. Build command `pnpm build`, deploy command `npx wrangler deploy` (the defaults). The Worker is named `meomni-help` in `wrangler.jsonc`; its `workers.dev` address serves the site under `/help/`.
3. Route: in the Worker's Settings › Domains & Routes, add the route `meomni.com/help*` on the `meomni.com` zone. Cloudflare runs Redirect Rules and Page Rules before Workers, so if today's 301 to `rendom.net/meomni` is one of those, add an exception for paths starting with `/help` to it. If the redirect is itself a Worker on `meomni.com/*`, the more specific `/help*` route wins and nothing else changes.

## Checklist

- [ ] Owner creates the GitHub repository and connects it to Cloudflare (account access and the `meomni.com` route are the owner's).
- [x] VitePress site with `srcDir: 'articles'`, `base: '/help/'`, Meomni brand settings in one file, built-in search, and a section in this README on writing and publishing an article.
- [x] Home and the Smartmarks article.
- [ ] Cloudflare route `meomni.com/help*` to the site; the rest of `meomni.com` keeps redirecting.

## Verification

- A production build runs locally with no errors.
- `meomni.com/help/smartmarks` serves complete HTML, readable with JavaScript off.
- Search finds the Smartmarks article.
- `meomni.com` itself still redirects to `rendom.net/meomni`.
