# Pell Pottery dashboard design

First notice the total and the row of real pots. Tables and controls stay quiet.

## Task
- **Main task:** the potter, on a phone or at the packing table: how is the month going, what do I post, what do I throw next?
- **Steps:** open (total is there), Pack, Mark packed. Kiln, + beside a pot or "Fill it for me".
- **To decide they need:** total and comparison, which pots earn it, orders by posting day, days until each pot runs out against the three weeks a new one takes, what is left after costs.
- **Can go wrong:** pressed the wrong order (undo), kiln full (said in words), nothing to pack (says so), nothing sold of a pot.

## Direction
- **Natural look:** glazed pots on a shelf in a studio, daylight from a window. Kept.
- **Current:** a chart placed straight on a full-width scene, with glass only on the floating bar: Tide Guide, Apple Design Award 2026 (https://www.apple.com/newsroom/2026/06/apple-reveals-winners-of-the-2026-apple-design-awards/). Fewer containers, each page led by its most important content: Shopify admin 2026 (https://www.shopify.com/blog/admin-new-look).
- **Generic version to avoid:** four number tiles and a gray line chart.
- **We do:** the shelf is the legend, the filter and the ranking of the sales chart. Our own idea.
- **Considered and dropped:** library directions jukebox, stained glass, goose game: none explains pots or sales.

## References
| Reference | What we took | Where | How we know |
| --- | --- | --- | --- |
| Tide Guide | chart on a full scene, palette of the subject, glass navigation | first screen | article text, not measured |
| Shopify admin 2026 | fewer containers, lead with the main thing | all sections | article text, not measured |

Sizes and colors are our own.

## Principles
1. A color in a chart is always the glaze of a pot.
2. Bare clay means sold out.
3. No number without a pot, a comparison or an action.
4. Glass floats, content does not.

## Color
Window blue #4f94c4 to apricot #f0c3a0 (cold studio, morning sun); ink #14263a; alarm #b3271d; spark #c43c12; kiln dark #2a0f1c and glow #ffab52; money yellow #f6c64f. Glazes: #6db5a4 #2b55bd #2f6b49 #a01c2c #fbf8f1 #3a1c14 #eaa92b #e85f2e.

Style study (suits it / color / type / easy / alive / memorable):
- kiln dusk gradient, Bricolage: 3 4 4 3 5 4. Red and brown bars sink into the wall.
- window light, sans: 5 4 4 5 4 4. Won. Took a warmer, stronger range from the first and added the window.
- flat pink, square, Gloock: 4 4 3 4 4 5. The euro sign is crossed by a hairline and small sizes are weak.

## Picture
Eight pots and a parcel rendered from code (.ui/build/pots.mjs, parcel.mjs), at true relative size. They reorder by sales, turn to bare clay when sold out, fill the kiln and the pile of parcels.

## Type
Gabarito 650 for numbers and headings (thick, round digits, like thrown pots), Onest for text. Tried on the real total: Funnel Display, Bricolage Grotesque, Familjen Grotesk, Host Grotesk, Rethink Sans, Unbounded, Anybody, Hanken Grotesk.

## Shape and layout
Pill for controls, 28 kiln, 18 blocks, 6 to 10 small. Phone: bar becomes a bottom tab bar, shelf scrolls sideways, plan rows put the time bar below.

## Motion
130ms press; 280 to 520ms cubic-bezier(.22,1,.36,1) for pots changing place on the shelf, pots entering the kiln, total rolling. Reduced motion: final state at once.

## Words
Plain, in pots, days and euros. No "revenue", "SKU" or "conversion".
