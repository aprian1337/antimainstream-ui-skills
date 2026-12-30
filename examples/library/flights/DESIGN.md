# Radius design

First notice the amount and the globe it reaches across.

## Task
- **Main task:** someone with some money and no plan: where could I go?
- **Steps:** slide the amount, press a city, see the cheapest day.
- **To decide they need:** the full price there and back, the day, how long it takes, how the body feels on arrival.
- **Can go wrong:** the amount reaches nothing (names the cheapest city), the chosen city gets too expensive (moves to the farthest one that still fits).

## Direction
- **Natural look:** a globe. Kept.
- **Generic version to avoid:** a search box with From, To and two dates over a beach photo.
- **We do:** start from the money, not the place. Fares sit on the map, the days are bars you slide along, and the flight is drawn as the sky you will pass through.

## References
| Reference | What we took | How we know |
| --- | --- | --- |
| Google Flights, 2026 | search by limits and flexible dates | guide, not measured |

## Color
Morning sky from violet #b3a1f5 to peach, ink #1d1450, and one hot orange #ff5a3c for the route and the cheapest day.

Style study, on the real first screen:
- dawn sky with a lit globe, Red Hat Display: won. Fares are readable and it feels like leaving early.
- black space, thin Hubot Sans: the usual globe on black, and the amount gets weak.
- flat orange poster, Outfit: strong from afar, but the coast and the labels fight.

## Type
Red Hat Display, tight and very large for the amount, because the amount is the search.

## Motion
The globe turns to the city and the route is drawn. Reduced motion: it is already there.

## Words
"Your body will think it is 6 am", not "time difference +2h".

All fares are samples. Map data and drawing code: `THIRD-PARTY.txt`.

## How it was checked
Looking at live sites was not possible here, so references were read about and not measured. Sizes and colors are our own. Tried in desktop Chromium at 1440 and 390 px, not on a real phone.
