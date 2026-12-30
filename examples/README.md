# Examples

| Folder | What it is |
| --- | --- |
| [`library/`](library) | Six everyday products, each in its own style, made with the newest version |
| [`previews/`](previews) | Three sketches to choose from, for a small cinema. Made on 30 December 2026 in the same way as the library pages, and corrected several times. The whale, the village and the popcorn are rendered from `objects/` |
| [`before-after/`](before-after/README.md) | The same request with and without the skills |
| [`tide-table/`](tide-table/index.html) | Can your boat cross the sandbar right now? A sea cut open, with a 3D boat |

## How the library pages were made

On 30 December 2026, one after another in a single working session with the newest skills. They are not first attempts: each page was looked at on desktop and phone and corrected several times, so they show what the process leads to and not what one request gives you.

| Folder | What it is for |
| --- | --- |
| `weather` | Do I need an umbrella, and when can I leave without getting wet? |
| `headphones` | Look at headphones from every side, hear what the dial does, buy them or a spare part |
| `ramen` | Put a bowl together, pick a stool and a time |
| `flights` | See where an amount of money gets you, and on which day |
| `music` | Play four songs and take them apart |
| `spending` | See what is left until payday and what filled the month |

- The first screen of each page was dressed in three styles before one was chosen. `DESIGN.md` says which ones lost and why.
- Live sites were blocked on the network, so references were read about and not measured.
- Every page passes `check-page` without exceptions. The main task was tried at 1440 and 390 px in desktop Chromium, also with canvas filters switched off, because Safari has none. They were not tried on a real phone or with a screen reader.
- The headphones and the ramen are rendered from `headphones.mjs` and `bowl.mjs` with `render-object`.

All names, prices, forecasts, fares and purchases are invented sample data, and nothing can be bought. The library pages from version 1.3.0 are in the git history.

The pages embed fonts under the SIL Open Font License 1.1. Names and license text: [FONT-LICENSES.txt](FONT-LICENSES.txt).
