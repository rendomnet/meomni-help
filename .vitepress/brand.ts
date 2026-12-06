// Everything specific to Meomni lives here. The config and theme read only
// this file, so a second help site (Kraken) can reuse them with its own brand.
import type { DefaultTheme } from 'vitepress'

export const brand = {
  name: 'Meomni',
  title: 'Meomni Help',
  description: 'How to use Meomni: Smartmarks, tasks, calendar, chat and your new tab.',
  // Public address of the site. `base` must match the path Cloudflare routes here.
  origin: 'https://meomni.com',
  base: '/help/',
  // Files in articles/public/
  logo: '/logo.png',
  favicon: '/logo.png',
  // Taken from the Meomni icon. light/dark are link and button colours that
  // stay readable on each background.
  colors: {
    light: { brand1: '#0b7aa3', brand2: '#1593c2', brand3: '#1aa3d1', soft: 'rgba(26, 163, 209, 0.14)' },
    dark: { brand1: '#4fd0f2', brand2: '#2fbfe6', brand3: '#1aa3d1', soft: 'rgba(26, 163, 209, 0.18)' },
  },
}

// The sidebar. An article's address is its file name and never changes once
// published (the extension links to it); the groups here can change freely.
// A new article needs a line here to appear in the menu.
export const sidebar: DefaultTheme.SidebarItem[] = [
  {
    text: 'Smartmarks',
    items: [{ text: 'What are Smartmarks?', link: '/smartmarks' }],
  },
]
