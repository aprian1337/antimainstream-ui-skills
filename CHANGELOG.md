# Changelog

## 1.4.0

- Much bigger library: 603 worlds (was 114), 100 products (40), 89 kinds of product (66), 80 layouts (24), 80 twists (20), 316 free fonts (54) and 61 galleries (20).
- New wild layer: 2,187 references known by name, kind and Wikipedia link. Every brief hands out three, and `search --in wild` finds them.
- `build-ui` is the main skill and says at which step it brings in each of the others. It asks about a missing logo before the style, because the style follows the brand.
- New skill `make-brand`: what the product stands for, one idea, and then logo, color, type, shape, pictures, words, motion and icons as one system. Logos start from research and a reason, in black, and are tested small before any color or motion. You get three directions with a recommendation before drawing, or describe your own, and choose again from the drawn ones. `logo-sheet` shows drafts where they will be seen and makes the favicon set. Pages without a logo get the name in type, not a symbol made up on the side.
- `build-ui` asks which style you want before it designs: three made for your app, mixed styles included, with one recommended, "you choose", or your own description. What you pick is kept through research, previews and checks.
- The agent now finds the style and the fonts itself and opens the library only afterwards. `library.mjs brief` no longer names a palette or fonts, and `craft.md` says how to find a font that fits: style first, then real candidates over the real page.
- Against flat pages: `no-slop` has a fifth step (put something in its place), `build-ui` says in which order to make a first screen around one working object, and `check-page` reports `flat` when three plain colors fill more than 75% of it.
- `build-ui` now requires browsing before a new page or a redesign, and writing the links in `DESIGN.md`.

- New skill `no-slop` for interfaces, style, wording, code and replies. The other skills read it first, and the Claude Code plugin also loads it at the start of each session.
- `check-page` reports dashes in visible text (`dash-copy`), pills with a bullet dot (`dot-chip`), colored left stripes (`side-stripe`) and arrows on many buttons (`button-arrows`).

- New order when things conflict: the user, UX, fit, current, surprise. `build-ui` no longer tells the agent to pick what a competitor would not dare. The natural look of a subject is always a candidate.
- New guides `ux.md` (the main task and its steps come before the look) and `current.md` (search for this year's products, and how to use glass, depth and other current ingredients well).
- `craft.md` has a part about finish: headline on the picture, one light source, three distances, detail at three scales.
- `glass` is reported only for panels with nothing behind them, or for more than eight.
- The library says when its match is loose, ignores filler words such as "someone who runs", and knows laundries, tailors and repair shops.
- Fewer false alarms: focus shown inside a custom control, stacked tab panels, and `alt` after a `>` in a template. `ui-check.json` may live in `.ui/`, and `check-page` accepts a file path with a query.
- `render-object` prints the box an object covers when `--frame` is used.
- New guide `style.md`: the agent chooses color, type, material and picture itself, from anywhere, by dressing the real first screen in three styles and scoring what it sees. Gradients, and glass over them, are welcome and never required.
- `check-page` and `scan-source` no longer fail a page for matters of taste. They ask about them (`style`), and report `average-look` when four or more come together.
- `preview-options` writes next to the files when they are in a folder inside `.ui/`, and uses file names when titles repeat.
- Three new before and after pairs, made by fresh agents, and new previews for a small cinema.
- Six new library pages: weather, headphones, ramen, flights, music and spending. They replace the six from 1.3.0.
- The tide example is new: a sea cut open, with a boat, a keel and a sandbar that follow the tide.
- `check-page` no longer takes an entrance animation that is still running on a slow machine for content that waits for scrolling.
- `build-ui` first asks whether you want to choose from previews or go with its recommendation. Previews are at least three sketches you can try, shown before any real code, with "none of these" as an answer.
- New script `preview-options` puts the sketches in one picture (desktop and phone) and in one page, and reports broken or lookalike options.
- References are suggestions. The agent chooses fonts, accent, palette, layout and motion itself, from anywhere, and may drop any reference or the whole library when it does not fit. References can be any site on the internet.
- Fonts are chosen by setting the real headline in at least three candidates and looking. A brief describes the type and names fonts only to compare with.
- `scan-source` reports `no-references` as a note, so a direction of your own passes.
- Rename the repository, package and Claude Code plugin to `antimainstream-ui-skills` and update installation instructions and CI badges.
- `check-page` accepts `--at` for a fixed UTC browser clock. The tide example is tested at a reproducible time instead of the CI runner's local time.

## 1.3.0

- A searchable reference library in `find-ui-references`: 114 visual worlds from outside the web, 40 products with colors from their published design packages, 65 kinds of product, layouts, twists, free fonts and galleries. Works offline.
- `library.mjs brief` combines them into three different directions and does not repeat itself. `search` and `show` look things up.
- `DESIGN.md` starts with the direction: what everybody does, what we do, and why the world explains the product.
- `render-object` keeps relative size with `--frame` and takes colors and states with `--set`.
- `check-page` says so when a file does not exist, and no longer calls system fonts of other platforms missing.
- Eight new examples from eight requests.

## 1.2.0

- New skill `make-ui-images`: suggests pictures, finds free ones on Openverse and Wikimedia Commons with their credits, and renders 3D objects from code.
- Color guidance rewritten: who carries the color, where it comes from, and how much of the screen it covers. `DESIGN.md` now records the palettes considered and the main picture.
- `check-page` reports `colorless`, `warm-paper`, `stock-blue` and `text-overlap`, and accepts a hash route as the page to check.
- Fewer false alarms: initials above a name, small hints inside a heading, the link to the view that is already open, and `#add` in code.
- The gym example is remade.

## 1.1.0

- `build-ui` and `find-ui-references` ask about references, direction and limits first, and search the internet when the user has none.
- Before and after examples made from the same request.
- Guidance for single-file pages, sample data and references that cannot be opened.
- `check-page` understands hash routes, tells quiet gray text from decorative color, and notes a first screen with nothing to press.

## 1.0.0

- First version: `build-ui`, `find-ui-references`, `add-ui-motion`, `check-ui`.
