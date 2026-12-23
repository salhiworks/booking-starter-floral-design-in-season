# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this floral design studio website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. Australia/Melbourne>
Spelling and currency: <e.g. en-AU, AUD>
What you make, in a few words: <e.g. weddings, dinners and single bunches>
Where you are, and which half of the world: <e.g. Portland, Oregon, northern>
What you can really get in each month: <e.g. May: peony, lilac, tulip, ranunculus>
Three jobs you are proud of: a large one, a long one and a small one: <e.g. an arch in a barn, last week of June>
What you tell people about budget: <e.g. spend it on the ceremony>
How early people should talk to you: <e.g. six months for a wedding>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, main button
   - What’s in season: heading above the year chart, text, your half of the world, january, february, march, april, may, june, july, august, september, october, november, december
   - The four bouquets: heading, in the summer bouquet, in the autumn bouquet, in the winter bouquet, in the spring bouquet
   - The work: large: heading, large: text, large: book link for, long: heading, long: text, long: book link for, small: heading, small: text, small: book link for
   - Consultations and prices: heading, text under the list
   - From talk to flowers: heading, step one, step one: text, step two, step two: text, step three, step three: text, step four, step four: text
   - Budget notes: heading, notes
   - Questions: heading, questions and answers
   - Booking: heading, text
   - Visit: heading, finding us
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page says plainly that a talk or a session is booked and that the flowers are priced afterwards, in writing. It claims no awards, reviews, years, number of weddings or venues. Add only what is true for you.
- The twelve month lists are written for Victoria, Australia. Rewrite them for your own growers and your own half of the world before you publish.
- The three jobs are described by place, month and flowers, with no client names. Replace them with your own work.
- The advice on lead times and budget is an example. Put in what you really tell people.
- The page never suggests paying, leaving a deposit or ordering flowers online.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. Services are listed in the order of the dashboard and grouped by words in their names: “consultation”, “chat”, “call” or “talk” goes under To talk, “trial”, “arrange”, “make”, “bench” or “with me” under To make, anything else under More. The first service is the one the first screen and the booking section speak of. The Book links under the three jobs use the service names written in Website → The work, and the link beside the bouquet uses the one of the small job. A line starting with “Good for:” in the description is shown on its own in the booking window.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- In Website → What's in season, rewrite the twelve lists and choose your half of the world. The first screen, the chart and the names of the seasons follow.
- Order matters: the first eight names of a month are the ones that stand in its word, from left to right (five on phones). Keep low, round flowers first and tall ones last, and no red flower third.
- A flower without a cut-out is printed without a picture. Thirty-two are ready; PHOTOS.md lists them.
- Change the four bouquets together with their lists of names.
- Phones show their own upright version of the table picture until you upload another one in Website → The work.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Requests wait for you to confirm them (Bookings → Confirm or Decline); switch on instant confirmation in Booking policies if you prefer.
