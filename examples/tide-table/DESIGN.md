# Low Water design

The first screen answers one question: can I get my boat over the bar right now? You see why: the harbor is cut open, with your boat, the water and the sand in one scale.

Low Water is an invented product, made to try these skills. Its tides are calculated from sample values, so do not sail by them.

## References

| Reference | What we took | Where it is used | How we know |
| --- | --- | --- | --- |
| [Tide Guide](https://developer.apple.com/news/?id=4r9b23wx) | The answer comes first ("low in 2 hours and 54 minutes"). One smooth curve for the day with a dot on the current moment. Each day gets its own small curve. Colors follow the sky through the day | First screen, week | Published feature with described screens |
| [Surfline](https://screensdesign.com/showcase/surfline-wave-surf-reports) | A scrubber along the bottom of the picture moves the whole view through time. Its reviewer calls the spot page overwhelming, so secondary data stays out of the first screen | Dragging the curve | Published breakdown of the screens |

## Principles

1. **Answer, then evidence.** The headline is a sentence a skipper would say. The picture proves it.
2. **The picture is the data.** The water rises and falls with the tide. The keel grows with the slider. The boat waits beside the bar until there is enough water, then sails over it. A dotted line shows the water it needs.
3. **Color means time of day.** Sky, sun, stars and lighthouse follow the hour.

## Color

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `sand` | `#ffd489` | `#14263d` | Page under the picture |
| `ink` | `#0b1d33` | `#ffeccb` | Text |
| `deep` | `#0c6f86` | `#2f93a8` | Hours with enough water |
| `open` | `#ff5d3d` | `#ff5d3d` | The chosen moment |
| `red` | `#c2293a` | `#c2293a` | Keel depth, "needs" label when the water is too low |
| `panel` | `#fff6e4` | `#fff6e4` | Glass over the sea |

The other colors belong to the drawing. Sky and water by hour are in `HOURS` in `tide.js`, the rest is in `scene.js`.

## Type

Overpass, from the lettering of road and harbor signs, for everything. Figures are tabular.

| Role | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- |
| Answer | 50 to 128px | 800 | 0.92 | -0.04em |
| Heading | 38 to 88px | 800 | 0.95 | -0.04em |
| Day | 26px | 800 | 1.5 | -0.02em |
| Detail | 22px | 600 | 1.3 | 0 |
| Body | 18px | 400 | 1.5 | 0 |

## Shape and layout

- The picture fills the first screen. One glass panel lies on it, because the sea should stay visible behind the controls.
- The day's curve is also the time slider.
- Radius: 34px on the panel, 28px on a phone, full on the button and sliders.
- On a phone the panel stacks, and the boat shrinks so the mast never reaches the text at high tide.

## Pictures

The boat and its keel are 3D models in `boat.mjs`, made with `render-object.mjs`. They are two pictures, so the page can stretch the keel to the depth of your boat. The rest is drawn on a canvas.

## Motion

Small waves, light and fish move all the time. Water, boat and keel follow the sliders softly. Returning to now takes 520 ms. It stops drawing when the picture is off screen. With reduced motion the whole picture stays, still, and changes at once.

## Words

Short, spoken, no jargon beyond "draught". Times on a 24-hour clock, heights in meters.
