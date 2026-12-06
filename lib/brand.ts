// Everything specific to Meomni lives here (colours are in app/global.css under
// "Brand"). The rest of the site reads only this file, so a second help site
// (Kraken) can reuse it with its own brand.
export const brand = {
  name: 'Meomni',
  title: 'Meomni Help',
  description: 'How to use Meomni in Chrome, on your phone and on your Mac: Smartmarks, tasks, calendar, chat and your new tab.',
  // Public address of the site. `base` must match the path Cloudflare routes
  // here and has no trailing slash (Next.js basePath).
  origin: 'https://meomni.com',
  base: '/help',
  // A file in public/
  logo: '/logo.png',
};
