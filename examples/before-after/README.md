# Before and after

Each pair answers the same request. Nobody edited the pages afterwards.

| Folder | Request |
| --- | --- |
| `hum-to-score` | Build a landing page for Nada, an app that turns a tune you hum into sheet music. Make it modern and beautiful. |
| `ceramics-sales` | Build a sales dashboard for someone who runs a small online ceramics shop. Make it modern and beautiful. |
| `observatory` | Build a website for a small public observatory, where people see if tonight's sky is clear and book a place at the telescope. Make it modern and beautiful. |
| `barber-booking` | Build a booking web app for a small barbershop with four chairs, where a customer picks a barber, a service and a time. Make it modern and beautiful. |
| `plant-shop` | Build a landing page for Akar, a shop that delivers houseplants and tells you which ones will survive in your room. Make it modern and beautiful. |
| `coffee-landing` | Build a landing page for Kasira, a cashier app for small coffee shops. Make it modern and beautiful. One file, index.html. |
| `gym-dashboard` | Build a dashboard for the owner of a small gym to manage members and class bookings. Make it modern and beautiful. One file, index.html. |

## The first three, 30 December 2026

A new agent for each page. Every agent got the same request and the same practical rules (one file, works offline, desktop and phone, nobody to ask). The "with" agents were also told to read `build-ui` and to report problems with the skills. No agent was told about the comparison.

**Before and after were made with different models.** Not all of the difference comes from the skills, so do not read these pairs as a measurement.

- The "without" pages were made once. Two of them were made again with one more sentence, "All text on the page is in English", because the first ones came out in Indonesian.
- The "with" pages come from a later round. The skills were changed several times that day: first an order for conflicts (the user, UX, fit, current, surprise), then a part about finish, then a style study in which the agent compares three styles of its own. These pages are the first attempt with the last version.
- In an early round a page without the skills, a full-screen night sky for the observatory, was better than the one with them, because the skills told the agent to pick what a competitor would not dare. That rule is gone.
- Live sites were blocked, so references were read about and not measured. The pages were checked in desktop Chromium only.

`DESIGN.md` is the agent's own record, with the styles it compared.

Forecasts, bookings, prices, sales and places are invented sample data. The stars and planets on the "with" page of the observatory are calculated for the real date.

## The other four, 24 December 2026

- Claude Sonnet in Claude Code, a new agent for each page.
- `barber-booking` and `plant-shop` use version 1.3.0, with the reference library. All four pages are first attempts, and the only ones. More in [examples](../README.md).
- Of the older two pairs, both "without" pages and the coffee "with" page are first attempts, and the only ones.
- The gym "with" page was made again. The first one was correct but gray and dull. The skills were changed after each round, with two new agents per round and the same request: more color (blue every time), no default blue (green, but only text and boxes), and then the `make-ui-images` skill. That makes ten more runs. This page is the better of the last two.
- The only difference in the instructions: the "with" agents were told to read `build-ui` and to report problems with the skills.
- Nobody was there to answer questions, so the skill chose the references itself. With your references and preferences it has more to go on.
- The agents could not open live sites or image sites from their network. They used published help pages and design breakdowns, and each `DESIGN.md` says so.
- The skills were improved afterwards with what these runs taught, so the coffee page is from an older version than the gym page.

"With" took longer: about 5 minutes against 1 and about twice the tokens for the coffee page, and 7 minutes for the gym page.

`gym-dashboard/kettlebell.js` is the object file the agent wrote for its render.

| Without | With |
| --- | --- |
| ![](../../docs/barber-without.jpg) | ![](../../docs/barber-with.jpg) |
| ![](../../docs/plants-without.jpg) | ![](../../docs/plants-with.jpg) |
| ![](../../docs/coffee-without.jpg) | ![](../../docs/coffee-with.jpg) |
| ![](../../docs/gym-without.jpg) | ![](../../docs/gym-with.jpg) |

Kasira, Akar, the barbershop and the gyms are invented. Fonts are listed in [FONT-LICENSES.txt](../FONT-LICENSES.txt), all under the SIL Open Font License 1.1.
