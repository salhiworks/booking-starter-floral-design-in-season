# Design: In Season

Posy & Thistle, a fictional floral design studio in Collingwood, Melbourne. What is booked is a consultation or a session at the bench with one florist. Never flowers.

## The idea

**The month decides.** People come to a florist with a date and a picture of a flower, and the two often do not fit. So the first screen is the month itself, set as wide as the page, with the flowers that are really cut around Melbourne in that month growing through its letters. Press another month: the old flowers sink, the new ones come up.

Everything after that reads the same twelve lists. The year chart turns them round (start with the flower, find the month), the tied bouquet shows the season, the flower lying on the booking section belongs to the month, and a month the visitor chose goes on the booking as its note: "Flowers for March."

Melbourne is in the southern half of the world. December is summer, June is winter, peonies are November.

## Colour

| Name | Value | Used for |
| --- | --- | --- |
| Butter | `#f4e7b0` | First screen, the table and jar pictures, the steps, the head and the talk cards of the booking window |
| Stem green | `#2c4720` | The months, the year chart, the large picture's caption, bench sessions, Visit, footer |
| Poppy | `#d5341c` (`--accent`, the owner's colour) | The month word, every Book button, the booking section |
| Petal | `#fffbef` | The shelf of names, prices, budget notes, questions, the booking window |
| Ink | `#1c2b14` | All text on pale grounds |

Poppy carries white text. Small poppy text on pale grounds uses the darker `--accent-ink`. All other colour on the page comes from flowers.

## Type

- **Vidaloka**: the month, headings, flower names, prices. A Didone with enough weight to stand among stems and stay readable.
- **Anek Latin**, variable in weight and width: everything that is read. It is set narrower in the shelf, the months and the chart, where twelve words share a row.

## Composition

1. **First screen**: the headline and Book at the left, the month across the whole width, eight stems, a shelf with their names, and twelve months as a switch. On phones: five stems, months on two rows, and the long words break in two (SEPTEM / BER).
2. **Or start with a flower**: thirty-two flowers on one year. The flower head sits where its season ends; the chosen month is a lit column.
3. **Tied, it comes to this**: one bouquet as tall as the screen, hanging from the green into the picture below, with its flowers set as large red words.
4. **This big. This long. This small.**: three jobs at their own size. A ceremony wall to wall, a table as a strip with its title spaced as wide as the table, a jam jar no bigger than a jam jar.
5. **Come and talk, or come and make**: free talks on petal, bench sessions on green under a pair of working hands.
6. **We buy them shut**: one peony opening in four steps. The columns widen as it opens.
7. **Where the money goes**: advice set large, with the flowers it names standing in the line.
8. **Before you book**, then **Bring us a date** on poppy red, then the window on Smith Street and the hours.

## The month, exactly

- `src/lib/season.ts` reads the twelve lists (Website → What's in season). `src/content/flowers.ts` says which cut-out belongs to a name, how long the stem truly is and where its foot stands. A name without a picture is still printed.
- The word is fitted to the width of the page, letter by letter, so MAY and SEPTEMBER both fill it.
- Letters stand in front of the leaves and the heavy blooms. From the middle of the word on, slim bare stems (`bare` in `flowers.ts`) may cross in front of a letter, on screens from 1024 px.
- Stems climb from left to right, so the headline always has clear ground above the low ones.
- The months are twelve real radio buttons. Arrow keys work, "now" marks the present month, and the new list of flowers is read out after a choice.
- The page opens on the current month and is complete if nobody touches it.
- The first screen's pictures depend on the visitor's date, so `index.html` preloads none of them.

## Motion

One movement: stems sink behind the shelf, the next month grows up letter by letter and stem by stem. The old month only leaves once the new pictures are ready. Nothing loops and nothing waits for scrolling. With reduced motion the month simply changes.

## Keep it this way

- Only put a flower in a month when it can be bought there in that month. This page is worthless with a tulip in January.
- Cut-outs keep their whole stem and their own leaves, and carry no shadow. They stand on the edge of the shelf, never in the air.
- The words beside a bouquet name what is in the picture, and nothing else. Change both together.
- Square corners, flat fields, no shadows, no small label above a heading.
- Never print the flowers in a grid of cards.
- Say "consultation" or "session" where something is booked. Never "order", never a price for flowers.

## Review rounds

**1. The first look at everything.** Stems collided at the left edge, the strip of months was too low to press, the price section had a dead corner, the four peonies were far too tall and the shop window far too short. → Stems placed by their own foot, a taller strip, hands over the green column, columns that widen with the flower, a full-height window.

**2. All twelve months, computer and phone.** Leaves hid letters: JULY lost its U and APRIL its P. Long words were tiny on phones. The chart lost its months while scrolling on a phone. The first screen was laid next to the custom cakes and the braiding sites: neither has a word that changes or stems rooted in it. → Letters in front, only bare stems crossing them, words on two lines on phones, sticky months, the table picture upright on phones with its title running down the side.

**3. The sizes between, and the demo bar.** The first and last flower were cut by the window's edge. On tablets the steps had holes and the hours broke over two lines. At 1920 the headline looked timid. → Stems held inside the page, a two-by-two of peonies, larger type on wide screens. The bar covers nothing, also at 393 × 659.

**4. The booking window.** It worked and belonged to nobody. → Butter cards for talks, green cards for bench sessions, the first consultation across the full width, prices in Vidaloka.

**5. Last corrections.** In October a red waratah stood behind the red letters: it changed places with the lilac. The ceremony picture was wider than the page at 1024. With booking switched off the phone number was poppy on poppy: it is the pale button now. Links on phones are 44 px high.
