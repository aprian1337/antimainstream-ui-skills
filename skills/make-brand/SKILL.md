---
name: make-brand
description: Build a brand that means something and looks made this year, from what it stands for, how it speaks to logo, colors, type, shapes, pictures, favicon, app icon, icon set and motion, all from one idea and working as one system. Stops logos that are only a character, object or animation borrowed from the page. Use whenever someone asks for branding, a brand or visual identity, a rebrand, brand guidelines, a logo, wordmark, monogram, mascot, favicon, app icon, PWA icon, social image or interface icons, whenever one of these is changed or judged, and whenever a page needs a logo and the project has none.
license: MIT
compatibility: The script needs Node 20 or newer and Playwright with Chromium.
---

# Make a brand

**First, read [no-slop](../no-slop/SKILL.md) and follow it for everything you make and say in this task.**

A brand is what people recognize and expect, before they read a word. A logo is one part of it. A logo with nothing behind it is a sticker, and five nice parts that do not belong together are five stickers. So start with what the product stands for, find one idea, and let every part come from it.

**If you came here from `build-ui`,** do not ask again what the user already answered there. Do the part that is needed, save the files and `BRAND.md`, and go back to the step you left. If you started here and the user wants a page or an app afterwards, go on with [build-ui](../build-ui/SKILL.md): the brand counts as its first answer.

## How much do they need?

| They ask for | You do |
| --- | --- |
| "Branding", "identity", "rebrand", or a new product with nothing yet | Everything on this page |
| A logo | Step 1 in a few lines, then [references/logo.md](references/logo.md): offer directions with a recommendation, draw, and let them choose. Say which colors and type go with it |
| A favicon, app icon, social image or icon set | The existing brand, then [references/icons.md](references/icons.md) |
| A page or an app, and a brand exists | Use the brand as it is. Never redraw, recolor or "improve" it without being asked |
| A page or an app, and there is no brand | Do not invent a symbol on the side. `build-ui` asks whether they want a real one first. Without a yes, set the name in well-chosen type and say that it is a placeholder |

**A rebrand keeps something.** Find out first what people already recognize, and keep the strongest part of it unless the user wants a clean break.

## 1. What it stands for

Ask the user, in their language, in one message. Skip what you know from the project. If nobody can answer, write your best guess and mark it as a guess.

- Who is it for, and what do they use today instead?
- What does it do that the others do not?
- If people remember one thing, which one?
- What should it never feel like?

Then research: the name (what it means and how it sounds, in the languages of its users), six or more rivals side by side (logo, color, type, tone), and three identities of this year from any trade with a case study that explains them. Describe only what you opened. Note what the whole trade shares: that is what nobody will remember.

Write one page, `BRAND.md`, and show it before you draw:

1. **Promise:** one sentence a customer could repeat. Not "empowering people through innovation".
2. **Character:** three words, each with its limit: "calm, not sleepy". Drop a word that every rival would also pick, such as modern, simple or trusted.
3. **The idea:** one picture or principle that carries the brand: "every seat counts", "the tide decides". Everything after this comes from it.

**Test the idea:** put a rival's name above the page. If it still fits, it says nothing yet. Then try to get a logo, a color, a way of cropping pictures and a movement out of it, in words. An idea that gives only a logo is too small.

## 2. Two or three routes

Do not polish one. Make two or three routes that differ in the idea and not only in the color. For each, one picture with the name, the mark, two colors, one headline and one real use, such as the home screen or a sign. `../build-ui/scripts/preview-options.mjs` puts three next to each other.

Say for each what it is good and weak at, recommend one, and offer "none of these". Then wait. If nobody can answer, take your recommendation and say so.

## 3. Build the system

Every part answers the same question: how does the idea show here?

| Part | Decide |
| --- | --- |
| **Logo** | By [references/logo.md](references/logo.md). It must hold without the rest |
| **Color** | One that people will connect with the name, not the one the trade shares, and how much of every surface it covers. Then a few helpers, with readable pairs in light and dark |
| **Type** | One voice for headlines, one for reading, found as `../build-ui/references/craft.md` says. Related to the letters in the logo, or clearly different on purpose |
| **Shape and layout** | One angle, corner, cut or rhythm from the mark, used for frames, patterns and sections |
| **Pictures** | What is shown, from how near, in which light. Three examples that fit and one that does not |
| **Character, if there is one** | Who it is, when it appears, when it stays away (errors about money, bad news). It is part of the brand and not automatically the logo |
| **Words** | How it greets, sells, explains a mistake and says sorry, in the language of the users. Write these four for real, with one line it would never say |
| **Motion and sound** | One movement that comes from the idea, used again and again. Only after the still parts work |
| **Icons** | By [references/icons.md](references/icons.md): favicon, app icon and interface icons |

**Choose two or three parts to be known for** and use them everywhere, the same way each time. People learn a brand by repetition. A color, a shape or a way of speaking that only you have is worth more than ten nice details, and no part is known on the first day, whatever it means.

**Current, not fashionable.** A brand of today works at 16px and on a wall, in dark mode, in one color, in motion and next to other apps, and it has rules that bend without breaking. That is what "modern" means here. The shapes and colors of this year's trend reports are a list of what will soon look dated. Look at them to know the crowd.

## 4. Try it on real things

Make at least four real uses: the first screen, the tab and app icon, a message or receipt, and one thing outside the screen that this business really has (a sign, a cup, a uniform, a parcel). Put them in one picture and look:

- Would you know they belong together **with the logo covered**? If not, the system is only a logo.
- Cover the name and put it between the rivals. Is it this brand, or the trade?
- Does it still suit a bad day: an error, a complaint, an unpaid bill?
- Small, one color, dark, bad printer: what breaks?
- Is there one thing you could describe to a friend tomorrow?

Fix the system and not the single picture.

## 5. Hand over

- `BRAND.md`: promise, character, idea, the parts with their values and reasons, what to do and what not to do with an example of each, in plain words. Two pages that people follow beat forty that nobody opens.
- The colors, type and shapes as tokens in `DESIGN.md` or the code, so that pages use them without thinking.
- The logo files and icons, as the two reference pages say.
- What is still open: guesses, font licenses, and that a check for similar marks is not a legal trademark search.

## Where this comes from

Opened in January 2027, and worth opening again: [Sagi Haviv on what a good logo needs](https://logogeek.uk/podcast/sagi-haviv/), [Ehrenberg-Bass on the parts people recognize](https://marketingscience.info/news-and-insights/brands-of-distinction), [a study of 597 logos](https://westminsterresearch.westminster.ac.uk/item/qx241/a-study-of-597-logos-shows-which-kind-is-most-effective), the [LogoLounge 2026 report](https://www.logolounge.com/trend/2026-logo-trend-report), [why AI logos look alike](https://www.ebaqdesign.com/blog/ai-startups-logos), and [Apple on app icons](https://developer.apple.com/design/human-interface-guidelines/app-icons). Rules of thumb without a source are our own judgment.
