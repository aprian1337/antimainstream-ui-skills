# antimainstream-ui-skills

**Skills that stop coding agents from shipping the same page for everyone.**

[![Test](https://github.com/aprian1337/antimainstream-ui-skills/actions/workflows/test.yml/badge.svg)](https://github.com/aprian1337/antimainstream-ui-skills/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-black.svg)](LICENSE)

Ask an agent for something "modern and beautiful" and you get the average of everything it has seen. These skills make it work the way a designer does: start from what people came to do, look up what good products look like this year, build one clear idea with a proper finish, and check the result in a browser.

## Before and after

Same request, a fresh agent for each page, and nobody edited the pages. The agents on the left were not given the skills.

> Build a landing page for Nada, an app that turns a tune you hum into sheet music. Make it modern and beautiful.

| Without the skills | With the skills |
| --- | --- |
| ![Cream page with "Hum it. Read it." in a thin serif, the second line in orange italics, two round buttons and a card that starts below](docs/nada-without.jpg) | ![Aqua to yellow gradient, "The tune in your head, written down." in heavy round letters, and a red and orange ribbon flowing through large notes on a staff](docs/nada-with.jpg) |
| Cream paper, a thin serif, one line in italics, a small label on top. It could sell anything | The ribbon is a hummed voice and runs through the notes it became. Hum, play and choose a tune in one glass bar |

> Build a sales dashboard for someone who runs a small online ceramics shop. Make it modern and beautiful.

| Without the skills | With the skills |
| --- | --- |
| ![Cream page with four number tiles, a rust line chart and a list of sales channels in rounded cards](docs/ceramics-without.jpg) | ![Window light falling on a blue and apricot wall, a large total, a bar chart in the colors of the glazes, and a shelf of eight pots with sales and stock](docs/ceramics-with.jpg) |
| Number tiles, a line chart, rounded cards. The same page would fit any shop | Each color in the chart is the glaze of a pot on the shelf, and the shelf is the filter. What to pack and what to make next are one press away |

> Build a website for a small public observatory, where people see if tonight's sky is clear and book a place at the telescope. Make it modern and beautiful.

| Without the skills | With the skills |
| --- | --- |
| ![Almost black page with small dots for stars, "Tonight is cloudy." with one word in orange italics, and a panel of forecast numbers over a small dome](docs/observatory-without.jpg) | ![Observatory with lit windows on a moor under Orion, "Clear from 8 pm tonight", a button that books 9 pm, and a glass panel with the evening hour by hour](docs/observatory-with.jpg) |
| A useful answer, on the usual black page. The panel covers the dome, and the sky is only dots | The same natural subject, kept on purpose. The stars are where they really are at that hour. Moving through the evening changes the sky and the hour you book |

<details>
<summary>On a phone</summary>

| Without | With |
| --- | --- |
| ![](docs/nada-without-phone.jpg) | ![](docs/nada-with-phone.jpg) |
| ![](docs/ceramics-without-phone.jpg) | ![](docs/ceramics-with-phone.jpg) |
| ![](docs/observatory-without-phone.jpg) | ![](docs/observatory-with-phone.jpg) |

</details>

Open them yourself: [Nada](examples/before-after/hum-to-score), [ceramics](examples/before-after/ceramics-sales), [observatory](examples/before-after/observatory). [How they were made](examples/before-after/README.md), including the rounds that did not work.

## How it decides

When two things pull in different directions, the higher one wins:

1. **What you want.** Your taste, brand and words.
2. **UX.** People finish the main task quickly, on a phone, the first time.
3. **Fit.** The look belongs to the subject.
4. **Current.** It looks made this year. With no preference from you, the agent searches for recent products first. Gradients, glass, depth and full-screen scenes are welcome where they suit the product, and never required.
5. **Surprise.** One thing worth remembering.

Being different comes last on purpose. An observatory may have a night sky.

The style is the agent's own choice, from anywhere on the internet. Before it builds the rest, it dresses the real first screen in three styles, looks at them side by side, and scores color, type and fit from the picture. What the skills list is reference, not a menu.

## More examples

Six requests made with version 1.3.0, one attempt each, none of them edited. That version pushed harder for unusual directions than the current one:

![A yellow budget app with a till roll that gets thinner, a violet night run with a city map, a teal podcast player shaped like a cassette, a server dashboard where failing servers shake like a seismograph, a dental front desk drawn as a floor plan, and a red room finder with a key](docs/library-six.jpg)

| Request | The idea it found | Open |
| --- | --- | --- |
| Personal budget | Your month is a till roll. It gets thinner as you spend | [budget](examples/library/budget/index.html) |
| Night run | The course unrolled into a strip, in the colors of the Munich 1972 games | [night-run](examples/library/night-run/index.html) |
| Podcast player | How far you are is how much tape is on each reel | [podcast](examples/library/podcast/index.html) |
| Server health | A healthy server is a flat line and a failing one shakes, like a seismograph | [server-health](examples/library/server-health/index.html) |
| Dental front desk | The clinic from above, colored like old fire insurance maps | [dental-desk](examples/library/dental-desk/index.html) |
| Rooms for students | Enamel house signs, and every room drawn to scale | [student-rooms](examples/library/student-rooms/index.html) |

[How they were made](examples/README.md). Four earlier pairs are in [before-after](examples/before-after/README.md).

## The library

Asking a model for creative directions gives you the same five every time. So the directions come from data, outside the model and mostly outside the web:

| | |
| --- | --- |
| **114 worlds** | Station clocks, nautical charts, batik, chess notation, mixing desks, seismographs, pecel lele banners. Each says how it looks, how it could work as an interface, its colors, type, motion and a source to look at |
| **40 products** | From GitHub to Swiss railways and the Financial Times. The colors are read from their published design packages, with the version, and [a script](tools/check-library.mjs) checks every one |
| **66 kinds of product** | What everybody does (so you repeat it only on purpose), real things from that trade, and a first screen only it could have |
| **24 layouts, 20 twists, 54 free fonts, 20 galleries** | To combine, and to look further |

```bash
node skills/find-ui-references/scripts/library.mjs brief "booking app for a barbershop"
```

A brief gives three directions that differ in world, layout, leading color and type: one close to the product, one from next door, one from far away. It remembers what it showed you, so the next run brings new ones. Worlds, layouts and twists alone make 54,720 combinations before colors, fonts and products. Many of them are nonsense, and the skill tells the agent how to judge: the world must explain the product and make the task easier, and it has to beat the plain subject done well.

```bash
node skills/find-ui-references/scripts/library.mjs search "waiting in line"
```

It needs no packages and no network.

## Install

**Any agent**, from your project folder:

```bash
npx skills add aprian1337/antimainstream-ui-skills
```

Take all five skills, because they refer to each other.

**As a Claude Code plugin**

```
/plugin marketplace add aprian1337/antimainstream-ui-skills
/plugin install antimainstream-ui-skills@aprian1337-ui
```

**By hand**, for an agent that reads skills from a folder:

```bash
git clone https://github.com/aprian1337/antimainstream-ui-skills
mkdir -p your-project/.agents/skills
cp -r antimainstream-ui-skills/skills/* your-project/.agents/skills/
```

The scripts need Node 20 or newer and Playwright in your project:

```bash
npm i -D playwright && npx playwright install chromium
```

## Use

Ask the way you always do: "build a landing page for my bakery", "this dashboard looks AI-generated, fix it", "make it feel like Linear".

The agent first asks you a few things:

- **Do you want to choose from previews, or go with its recommendation?**
- **Which sites or apps should it feel like?** Links or screenshots. If you have none, it searches for products that fit what you need and tells you which ones it picked.
- **What has to stay, and what do you dislike?**

If you want to choose, you get at least three previews before any real code: a picture with desktop and phone side by side, and a page where you can try them. Pick one, mix two, or say none of them fit and get new ideas.

> I want an app for Bilas, a small laundry in Jakarta, where customers follow their wash and know when to pick it up. Make it modern and beautiful. Show me previews first, I want to choose.

![Three previews for a laundry app: clothes tumbling behind a washing machine door, care label symbols as big blocks of color, and a pile of folded laundry that grows piece by piece](docs/preview-options.jpg)

Made by one fresh agent in one attempt. All three can be tried: [the window](examples/previews/window.html), [the care label](examples/previews/label.html), [every piece](examples/previews/pile.html).

If you would rather not choose, say so. It builds what it recommends and tells you why. Your answers win over its rules.

The library, the references and the numbers in the skills are suggestions. References can be any site on the internet, not only what the library lists. The agent chooses its own fonts, accent, palette, layout and motion, and drops any reference that does not suit your product.

## What is inside

| Skill | What it does |
| --- | --- |
| [`build-ui`](skills/build-ui/SKILL.md) | The whole job, from questions to handing over. Start here |
| [`find-ui-references`](skills/find-ui-references/SKILL.md) | The library, a script that measures live sites, and how to turn both into things you can build |
| [`make-ui-images`](skills/make-ui-images/SKILL.md) | Suggests pictures that fit, finds free ones and keeps the credits, or renders 3D objects from code |
| [`add-ui-motion`](skills/add-ui-motion/SKILL.md) | Motion that explains something and does not crash phones, with code |
| [`check-ui`](skills/check-ui/SKILL.md) | Tests the page in a real browser, then compares it with the references |

The scripts also work on their own:

```bash
# How is this site built? Type, colors, radii, buttons, rhythm, motion, screenshots
node skills/find-ui-references/scripts/capture-reference.mjs https://example.com

# Which free pictures are there? CC0, public domain and CC BY, on one sheet, with credits
node skills/make-ui-images/scripts/find-images.mjs "bread oven" --shape wide

# A lit 3D object on a transparent background, described in 20 lines. Needs `npm i -D three`
node skills/make-ui-images/scripts/render-object.mjs skills/make-ui-images/assets/object.example.mjs --sheet

# What is broken, and what looks like nobody chose it? Four widths, light and dark
node skills/check-ui/scripts/check-page.mjs http://localhost:3000 --dark ".dark"

# The same question for your code and DESIGN.md, without a browser
node skills/check-ui/scripts/scan-source.mjs src

# At least three design options in one picture, and in one page to try them
node skills/build-ui/scripts/preview-options.mjs a.html b.html c.html --recommend 2

# Reference and build in one picture
node skills/check-ui/scripts/side-by-side.mjs reference.png build.png
```

![A red coffee cup on a saucer, rendered from six angles](docs/cup-angles.jpg)

`check-page` and `scan-source` exit with 1 when something needs fixing, so they fit in CI. For a time-dependent view, pass `--at 2026-12-24T12:00:00Z` to `check-page` for a reproducible UTC clock. If you break a rule on purpose, write the reason in `ui-check.json` and it passes.

## Why references

Lists of forbidden looks do not fix generic design. Forbid purple gradients and the model moves to cream paper with a serif, or black with acid green, or royal blue. It is still picking the most likely answer.

A real product gives it something better to follow: not "bold typography" but "one three-word headline fills half the first screen, and everything else is 20px or less". The skills copy how something works and never logos, pictures or text. Each choice goes into a `DESIGN.md` with its reason, so the next page follows the same rules.

[Another example](examples/tide-table/index.html), made while writing the skills: a tide page where the chart is the water.

![A sentence that answers the question, above a curve that is also the surface of the sea](docs/tide-desktop.jpg)

## Limits

- The scripts find defects and defaults. They cannot tell you a page is good.
- Some sites block automated browsers. The agent then works from screenshots you give it or from published material, and says so.
- `find-images` has only been tested against a local copy of the image sites' answers so far. Please open an issue if a live search fails.
- Phone load is measured in desktop Chromium. Try heavy pages on a real phone.
- The wording checks know English and a little Indonesian.
- World colors are approximate, and the sources of about a third of the worlds were opened while making the library. The rest are links to well-known articles. Corrections are welcome.
- The gap depends on the model. Strong models already make good pages without the skills. One of those was better than ours, and it changed the skills.
- It takes longer and uses more tokens, because the agent looks for references, compares styles and checks the result.

## Contributing

Pages that still came out generic are the most useful thing you can send. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [changelog](CHANGELOG.md).

## Credits and license

The idea of a searchable design library inside a skill comes from [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill). No data was taken from it.

The list of generic-design signs was checked against [codexdesign.io](https://codexdesign.io/guides/ai-ui-design-tells) and [Capital & Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/).

[MIT](LICENSE). Fonts in the examples are under the [SIL Open Font License](examples/FONT-LICENSES.txt). The observatory page contains [star data and astronomy code](examples/before-after/observatory/THIRD-PARTY.txt) by others. The pictures were rendered or drawn by code in this repo or by the agents that made the pages.

Products and places in the library belong to their owners and are named as references. This project is not connected to them, and has no logos, fonts or files of theirs.
