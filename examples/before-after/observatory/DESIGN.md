# Harrow Fell Observatory design

Notice first whether tonight is clear, written on tonight's own sky; everything else is quiet until you choose an hour.

## Task

- **Main task:** someone at home, usually on a phone in the late afternoon, asks "is it worth going up tonight?" and books.
- **Steps:** read the answer, press "Book 9 pm tonight", name and email, done. The clearest open hour is already chosen.
- **To decide they need:** clear or not, which hour, places left, what is up, what happens if cloud comes.
- **Can go wrong:** cloudy night (main button becomes a clearer night), full hour, wrong email, second booking (says it replaces the first), change of mind (cancel with undo), other time zone (all times are observatory time).

## Direction

- **Natural look of the subject:** a night sky over a dome. Kept, and made true: 5,044 real stars, the Milky Way, planets and Moon for the date and hour.
- **Current:** glass and a palette matched to the sky, from Tide Guide and Moonlitt, 2026 Apple Design Award winners. Here glass is one panel, the time control.
- **Generic version to stay clear of:** a stock starfield with three feature cards.
- **We do:** one time control moves the sky, the clouds, the twilight and the booking hour together. Our own idea.
- **Considered and dropped:** the library's moon almanac (makes the hour harder to see), Marber grid and sampler (no real match).

## References

| Reference | What we took | Where it is used | How we know |
| --- | --- | --- | --- |
| [Tide Guide, Apple Design Awards 2026](https://www.apple.com/newsroom/2026/06/apple-reveals-winners-of-the-2026-apple-design-awards/) | Full-screen chart, colors that match the sky | Hero, night strips | Read about, not seen or measured |
| [Milky Way planning app, PetaPixel, June 2026](https://petapixel.com/2026/06/16/photographers-new-app-takes-the-guesswork-out-of-milky-way-photography/) | A go or no-go answer, and the next good night if it is no | Headline, main button on cloudy nights | Read about |
| [McDonald Observatory, change of plans](https://mcdonaldobservatory.org/visit/change-of-plans/) | Decision two hours before, by email; telescope tour instead | Visiting, booking | Read |

## Principles

1. Color means light: twilight, lamps, red dome light, dawn. No decoration color.
2. Lamp orange is the doorway and the next step, nothing else.
3. Everything drawn in the sky is where it really is, except the Moon's size.
4. The slider is a bonus. The hour buttons and the main button do the whole job.

## Color

| Token | Value | Use |
| --- | --- | --- |
| `night` | #070f26 | Page |
| `deep` | #0b1836 | Solid version of glass |
| `sheet` | #14264d | Booking |
| `field` | #0c1a3a | Fields |
| `moon` | #f6f1e6 | Text, chosen hour |
| `mist` | #c3cde2 | Supporting text |
| `line` | #3b5182 | Edges |
| `lamp` | #ffb65c | Main action, focus |
| `lamp-ink` | #2a1503 | Text on lamp |
| `oxide` | #6a1610 | Red light section |
| `dawn-ink` | #1d2a4a | Text at dawn |

Only one theme: it is night. The page itself runs from night through the red light inside a dome to sunrise.

Style study (`.ui/styles`, picture in `.ui/options/options.png`), suits / color / type / easy / alive / memorable:
1. Natural night, gradient sky, glass, Funnel Display: 5 4 4 5 5 4. Won.
2. Red dome light, ink panels, condensed Mona Sans: 3 4 4 4 4 5. Reads as danger on a first screen. Its red became the eyepiece section.
3. Printed star chart, black on pale, Gloock: 3 2 3 2 2 4. "Clear tonight" does not read on a white sky. Its constellation lines stayed.

## Picture

A modeled observatory on a moor, rendered twice (sky light and lamp light) and mixed live to match the sun's height, in front of a computed sky.

## Type

| Role | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display | Funnel Display | 46 to 124px | 480 | 0.93 | -0.045em |
| Heading | Funnel Display | 42 to 86px | 480 | 1 | -0.035em |
| Body | Funnel Sans | 17px | 400 | 1.55 | 0 |
| Control | Funnel Sans | 16 to 19px | 560 to 620 | 1.3 | -0.01em |

Calm and wide, with small notches in r, d and n that give "Clear from" a voice. Tried on the real headline: Bricolage Grotesque, Familjen Grotesk, Mona Sans wide, Anybody, Afacad Flux, Gloock, Young Serif.

## Shape and layout

- Radius: 12 field, 14 hour, 16 strip, 26 panel, round buttons.
- Phone: hour buttons fill the width, strips go under their day, eyepiece leads its section, booking is a full sheet.

## Motion

| Duration | Easing | Use |
| --- | --- | --- |
| 130ms | ease-out | Press |
| 240 to 320ms | cubic-bezier(.22,1,.36,1) | Strips, sheet |
| 2.4s, once | cubic out | Dusk falls to the chosen hour on opening. Text does not wait |
| 11s, on request, can be paused | linear | Play the night |

With reduced motion the sky jumps to the chosen hour. The sky is drawn only when the time changes.

## Words

Plain, short, spoken. "Clear from 8 pm tonight", never "optimal viewing conditions".
