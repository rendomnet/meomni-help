#!/usr/bin/env node
// Every screenshot the help uses, in both themes, as a batch for the Kraken monorepo's
// screenshot tool. Run from this folder's parent:
//
//   node screenshots/shots.mjs > /tmp/shots.json
//   cd <projects-root>/kraken/tauri && pnpm screenshots meomni --batch /tmp/shots.json
//
// Each shot is saved as public/screens/<name>-light.png and <name>-dark.png, which an
// article shows with <Screenshot name="<name>" />. Add `only=name,name` to retake a few.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/screens');

// Surfaces: the side panel (420×880, drawn at 2×), a window (1440×900 at 2×) for screens
// that spread out, and the new tab at Full HD.
const panel = { surface: 'panel', scale: 2 };
const window = { surface: 'newtab', size: '1440x900', scale: 2 };
const newtab = { surface: 'newtab', size: '1920x1080', scale: 1 };

const customize = '[data-testid=newtab-customize-layout]';
const sheetTab = (value) => `[data-testid=new-tab-settings-tabs] [data-value=${value}]`;
const wallpaperKind = (value) => `[data-testid=wallpaper-kind] [data-value=${value}]`;
const layout = (value) => [customize, sheetTab('layout'), `[data-testid=new-tab-layout-${value}]`];
// The assistant greets every fresh new tab with a briefing; most shots close it first.
// It comes once per session, so the briefing shot goes first and the rest close it if it shows.
const okay = '?[data-testid=newtab-assistant-dismiss]';
const quiet = (shot) => ({ ...shot, click: [okay, ...(shot.click ?? [])] });
// A mock Smartmark's screen. Its id holds an encoded address, so the query encodes it again.
const smartmark = (screen, id) => `/smartmarks/${screen}?smartmark=${encodeURIComponent(encodeURIComponent(id))}`;
const backpack = 'w_bellroy.com/products/classic-backpack';
// Meomni on a web page: the Kraken tool's mock pages (scripts/screenshots/pages/meomni), in a
// laptop-sized window. The card opens as "Add Smartmark" in the page's menu opens it.
const shop = 'https://fieldkit.example/products/trail-daypack-20';
const article = 'https://slowmornings.example/pour-over-coffee';
const onPage = { surface: 'newtab', size: '1280x720', scale: 2 };
const addSmartmark = (url = shop) => ({ type: 'pageFrame.openSmartmark', payload: { url, title: 'Trail Daypack 20L · Fieldkit' } });
const card = '[data-testid=page-smartmark-card]';
const action = (label) => `[data-testid=selection-bar-action][aria-label="${label}"]`;

const SHOTS = {
  // Get started
  'assistant-briefing': { route: '/newtab', ...newtab, wait: 6000 },
  'home': quiet({ route: '/newtab', ...newtab, wait: 800 }),
  'side-panel-apps': { route: '/chat', ...panel, click: ['[data-testid=rail-apps-button]'], wait: 600 },
  'omnisearch-answer': { route: '/calendar', ...panel, click: ['[data-testid=omnisearch-field]'], type: '5 km in mi', wait: 800 },
  'omnisearch-window': quiet({ route: '/newtab', ...window, click: ['[data-testid=newtab-search] input'], type: 'design', wait: 1200 }),
  'connections': { route: '/settings/integrations', ...panel },

  // New tab
  'home-customize': quiet({ route: '/newtab', ...newtab, click: [customize], wait: 800 }),
  'widgets-customize': quiet({ route: '/newtab', ...newtab, click: ['[data-testid=dashboard-customize-widgets]'], wait: 800 }),
  // The layout shots save their layout to the account: later new tab shots in the session use Minimal.
  'home-classic': quiet({ route: '/newtab', ...newtab, click: layout('classic'), press: ['Escape'], wait: 1200 }),
  'home-speed-dial': quiet({ route: '/newtab', ...newtab, click: layout('speedDial'), press: ['Escape'], wait: 1200 }),
  'home-minimal': quiet({ route: '/newtab', ...newtab, click: layout('minimal'), press: ['Escape'], wait: 1200 }),
  'wallpaper-panel': quiet({ route: '/newtab', ...newtab, click: [customize, sheetTab('wallpaper'), wallpaperKind('plain')], wait: 1500 }),
  'wallpaper-space': quiet({ route: '/newtab', ...newtab, click: [customize, sheetTab('wallpaper'), wallpaperKind('scene'), '[data-testid=wallpaper-scene-space]'], press: ['Escape'], wait: 2500 }),
  'wallpaper-aquarium': quiet({ route: '/newtab', ...newtab, click: [customize, sheetTab('wallpaper'), wallpaperKind('scene'), '[data-testid=wallpaper-scene-aquarium]'], press: ['Escape'], wait: 2500 }),
  'wallpaper-photo': quiet({ route: '/newtab', ...newtab, click: [customize, sheetTab('wallpaper'), wallpaperKind('photo')], press: ['Escape'], wait: 3000 }),
  'appearance-presets': { route: '/settings/presets', ...window },
  // The new tab under each preset, for the front page's carousel. A preset sets its own
  // colour scheme, so some look the same in both themes. Applying one can bring the
  // assistant's briefing back, hence the second `okay`. The carousel loads them as WebP:
  //   for f in public/screens/preset-*.png; do cwebp -q 82 "$f" -o "${f%.png}.webp" && rm "$f"; done
  ...Object.fromEntries(
    ['timeline', 'speedDial', 'cyberpunk', 'space', 'plus', 'digital', 'matrix', 'commander', 'clock', 'balanced'].map((id) => [
      `preset-${id}`,
      quiet({ route: '/newtab', ...newtab, click: [customize, sheetTab('presets'), `[data-testid=appearance-preset-${id}]`, okay], press: ['Escape'], wait: 4500 }),
    ]),
  ),
  'appearance-colors': { route: '/settings/color-scheme', ...panel },

  // Organize
  'smartmarks': { route: '/smartmarks', ...window, click: [':nth-match(:text-is("Smartmarks"), 2)', '[data-value=grid]'], wait: 2500 },
  'smartmarks-panel': { route: '/smartmarks', ...panel, click: ['[data-testid=smartmarks-tabs] [data-value=all]'], wait: 1500 },
  // Taller than the panel, so the price chart and the whole form show.
  'smartmarks-details': { route: smartmark('item', backpack), ...panel, size: '420x1040', wait: 2500 },
  'smartmarks-edit': { route: smartmark('edit', backpack), ...panel, size: '420x1260', wait: 2500 },
  // Before the cards save anything, so the overlay's bookmarks bar is the usual one.
  'page-overlay': { page: article, ...onPage, size: '1280x1000', click: ['[data-testid=notch]'], wait: 2500 },
  // Saving bookmarks the page: the second card finds it saved. The folder shot saves another colour's address.
  'smartmark-card': { page: shop, ...onPage, message: addSmartmark(), hover: card, wait: 3000 },
  'smartmark-card-existing': { page: shop, ...onPage, message: addSmartmark(), hover: card, wait: 3000 },
  'smartmark-card-folder': { page: `${shop}?colour=black`, ...onPage, message: addSmartmark(`${shop}?colour=black`), click: ['[data-testid=page-smartmark-folder]'], hover: '[data-testid=page-smartmark-folder-option]', wait: 1500 },
  'tasks': { route: '/tasks', ...window },
  'tasks-today': { route: '/tasks', ...window, click: [':text-is("Today")'], wait: 800 },
  'tasks-panel': { route: '/tasks', ...panel },
  'calendar': { route: '/calendar', ...window },
  'calendar-year': { route: '/calendar?view=year', ...window },
  'calendar-panel': { route: '/calendar', ...panel },
  'notes': { route: '/notes', ...window, click: ['[data-testid=notes-item]'], wait: 800 },
  'focus': { route: '/focus', ...window },
  'focus-panel': { route: '/focus', ...panel },

  // AI and the web
  'chat': { route: '/chat', ...panel },
  'web-pages-settings': { route: '/settings/web-pages', ...panel },
  'assistant-settings': { route: '/settings/assistant', ...panel },
  'selection-bar': { page: article, ...onPage, select: '#lead', wait: 800 },
  'selection-bar-more': { page: article, ...onPage, select: '#lead', click: ['[data-testid=selection-bar-more]'], wait: 800 },
  'page-answer': { page: article, ...onPage, select: '#lead', click: [action('Summarize')], wait: 4000 },

  // Listen and read
  'listen': { route: '/listen', ...window },
  'listen-panel': { route: '/listen', ...panel },
  'radio': { route: '/radio', ...window },
  'radio-panel': { route: '/radio', ...panel },
  'news': { route: '/news', ...window },
  'news-panel': { route: '/news', ...panel },

  // Tools
  'calculator': { route: '/calculator', ...panel, type: '(12.5+7)*3', wait: 600 },
  'converter': { route: '/converter', ...panel },
  'qr': { route: '/qr', ...panel, click: ['textarea'], type: 'https://meomni.com', wait: 800 },
  'emoji': { route: '/emoji', ...panel },
  'password': { route: '/password', ...panel },
  'weather': { route: '/weather', ...window },
  'weather-panel': { route: '/weather', ...panel },

  // Reference
  'settings': { route: '/settings', ...window },
  'settings-panel': { route: '/settings', ...panel },
};

const only = process.argv.find((arg) => arg.startsWith('only='))?.slice(5).split(',');
const batch = [];
for (const theme of ['light', 'dark']) {
  for (const [name, shot] of Object.entries(SHOTS)) {
    if (only && !only.includes(name)) continue;
    batch.push({ ...shot, theme, out: path.join(out, `${name}-${theme}.png`) });
  }
}
process.stdout.write(JSON.stringify(batch, null, 1));
