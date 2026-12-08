# Help Content Plan

Status: Done, 2026-12-07 (all 27 articles written, 46 screenshots, each in light and dark). Owner's bar: top-class help that a Meomni user understands at a glance.

Source of truth: the Kraken app, `kraken/tauri/apps/meomni` (pages, components, `docs/tasks/` specs). Never the legacy `meomni/ext`.

## Definition of Done (every article)

1. Headings and button names are the words on screen, checked in the source.
2. Only built behaviour; Draft specs are left out.
3. A screenshot of every main screen it describes, in **light and dark**, taken from the real extension with mock data (`screenshots/shots.mjs`). Full-window shots where the screen is built for the window (Smartmarks grid, task board, Calendar, News, Weather, new tab); side panel shots where that is how it is used.
4. Steps for tasks, tables for settings and choices, callouts only for what readers trip on.
5. Listed in `articles/meta.json`; `pnpm build` passes; checked in the browser in both themes.

## Articles (27)

| Group | Articles | Screenshots |
| --- | --- | --- |
| Get started | getting-started, side-panel, omnisearch, accounts, connections | new tab; Apps panel; Omnisearch on the new tab and a quick answer; Connected accounts |
| New tab | home, widgets, wallpaper, appearance | Modern, Classic, Speed dial, Minimal; Customize layout; Customize widgets; assistant briefing; Wallpaper panel, Aquarium, Photo; Presets; Color scheme |
| Organize | smartmarks, tasks, calendar, notes, focus | Smartmarks masonry grid (products with prices, videos, recipes, articles) and panel; task board, Today view, panel; Calendar window, year, panel; Notes; Focus window and panel |
| AI and the web | chat, web-pages, assistant | Chat; On web pages settings; Assistant settings |
| Listen and read | listen, radio, news | Listen Library window and panel; Radio window and panel; News window and panel |
| Tools | tools, weather | Calculator, Converter, QR code, Emoji, Password; Weather window and panel |
| Reference | settings, shortcuts, plus, troubleshooting | Settings window and panel |

## Mock data (Kraken `scripts/screenshots/mocks/meomni/`)

- Smartmarks: every kind a card has. Products with price history, a drop, a watch and an unavailable one; YouTube videos with chapters; a rated recipe; articles with pictures; a plain link. Pictures are each page's own shared image.
- Listen: four Library readings (in progress, finished, a selection, your text).
- Existing: tasks, calendar, notes, news, weather, mail, briefing, focus history.

## Screenshot tool additions (Kraken `scripts/screenshots/index.mjs`)

- `--type <text>` types into the focused field (Omnisearch).
- `--press <key>` presses keys after the clicks (Escape to close a sheet).
- A `?selector` click is skipped when nothing shows (the assistant briefing comes once per session).
- A batch keeps going past a failed shot and reports it.
- `--page <url>` opens a mock web page (`scripts/screenshots/pages/meomni`, invented sites on `.example` hosts, served by `mocks/meomni/pages.mjs`); `--select` selects text with the mouse; `--message` sends the page's content script a message as the background does (`pageFrame.openSmartmark` opens the Smartmark card); `--hover` keeps a card open. Clicks and hovers look inside frames too.

## Not Yet

- On-page task cards (reading aloud, writing an answer) and the browser's own right-click menu, which is drawn outside the page and cannot be captured.
- Privacy article: needs the owner's decisions on what is stored where.
- Reply helper, read on visit, price-drop alerts: not built.
- Help buttons in the extension (Kraken `online-help.md`).
- Phone and Mac apps.
