# Kuma Ramen design

First notice the bowl. It is the order.

## Task
- **Main task:** a hungry person on a phone: put a bowl together and have it ready when I arrive.
- **Steps:** broth, toppings, Order. A stool and a time are already chosen and can be changed.
- **To decide they need:** what it looks like, the price as it grows, when a seat is free.
- **Can go wrong:** cannot decide ("Let the cook choose"), stool taken (says so), only pickup (press your stool again).

## Direction
- **Natural look:** the bowl from above and a loud street sign. Kept.
- **Generic version to avoid:** a grid of food cards with a plus button.
- **We do:** every topping lands in the bowl, and the broth changes the whole shop. Seats are picked on the counter itself.

## Color
One color per broth: shoyu yellow #ffcb2e, miso pink #ff9ec4, tonkotsu mint #7fd6cf, tantan green #b9e34a. Lacquer red #c4231a and dark brown #2a0906 stay the same.

Style study, on the real first screen:
- sunburst poster, Dela Gothic One: won. Appetite first, and the red bowl keeps its place on every color.
- dark counter, thin Rubik: cozy, but the nori and the broth disappear.
- pale paper, Darumadrop One: charming, and the food looks less fresh.

No reference site was used. The look comes from ramen shop signs and rays on old posters.

## Picture
Bowl, broth and eight toppings are rendered from code (`bowl.mjs`) as layers under one light.

## Type
Dela Gothic One, heavy like a painted sign, also for the kana behind the bowl. Rubik for text.

## Motion
Toppings drop with a small bounce, the color of the shop fades over. Reduced motion: they are simply there.

## Words
What a cook would say: "Noodles are cut. They rest until noon so that they keep their bite."

## How it was checked
Looking at live sites was not possible here, so references were read about and not measured. Sizes and colors are our own. Tried in desktop Chromium at 1440 and 390 px, not on a real phone.
