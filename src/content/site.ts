import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const EMPHASIS = 'Wrap a word or two in *asterisks* to emphasise them.';
const MONTH = 'Flower names with commas between them. The first eight stand on the first screen, left to right (the first five on a phone).';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Posy & Thistle', maxLength: 40, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'The month, the buttons and the booking section. Text on it is chosen for you.', default: '#d5341c' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The first thing visitors see. The month and its flowers come from “What’s in season”.',
      fields: [
        { type: 'text', id: 'hero.title', label: 'Headline', help: EMPHASIS, default: 'The month decides.', maxLength: 80, required: true },
        { type: 'longText', id: 'hero.intro', label: 'Introduction', default: 'We design weddings, tables and single bunches with what growers around Melbourne are cutting. Bring your date and we start from there.', maxLength: 220 },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book a consultation', maxLength: 28, required: true },
      ],
    },
    {
      id: 'season',
      label: 'What’s in season',
      description: 'What you can get in each month. The first screen, the year chart and the bouquets all read these lists.',
      fields: [
        { type: 'text', id: 'season.title', label: 'Heading above the year chart', help: EMPHASIS, default: 'Or start with a flower.', maxLength: 70, required: true },
        { type: 'longText', id: 'season.intro', label: 'Text', default: 'If it has to be peonies, the date moves to November. This is when each one is worth buying in Victoria; a warm spring or a wet one shifts it by a week or two.', maxLength: 260 },
        { type: 'choice', id: 'season.half', label: 'Your half of the world', help: 'Decides which months the four bouquets stand for.', default: 'south', options: [{ value: 'south', label: 'Southern: December is summer' }, { value: 'north', label: 'Northern: December is winter' }] },
        { type: 'longText', id: 'month.1', label: 'January', help: MONTH, default: 'Dahlia, Hydrangea, Garden rose, Zinnia, Sunflower, Red flowering gum, Kangaroo paw, Delphinium, Queen Anne’s lace, Silver dollar gum', maxLength: 300, rows: 2 },
        { type: 'longText', id: 'month.2', label: 'February', default: 'Dahlia, Zinnia, Hydrangea, Garden rose, Sunflower, Red flowering gum, Tuberose, Delphinium, Silver dollar gum', maxLength: 300, rows: 2 },
        { type: 'longText', id: 'month.3', label: 'March', default: 'Zinnia, Hydrangea, Dahlia, Garden rose, Chrysanthemum, Sunflower, Rosehip, Tuberose, Silver dollar gum', maxLength: 300, rows: 2 },
        { type: 'longText', id: 'month.4', label: 'April', default: 'Dahlia, Chrysanthemum, Garden rose, King protea, Nerine, Banksia, Oak leaf, Rosehip, Tuberose, Zinnia, Silver dollar gum', maxLength: 300, rows: 2 },
        { type: 'longText', id: 'month.5', label: 'May', default: 'Chrysanthemum, King protea, Dahlia, Nerine, Banksia, Oak leaf, Silver dollar gum, Rosehip', maxLength: 300, rows: 2 },
        { type: 'longText', id: 'month.6', label: 'June', default: 'Hellebore, King protea, Anemone, Jonquil, Banksia, Silver dollar gum', maxLength: 300, rows: 2 },
        { type: 'longText', id: 'month.7', label: 'July', default: 'Anemone, Hellebore, King protea, Jonquil, Iceland poppy, Banksia, Magnolia, Wattle, Silver dollar gum', maxLength: 300, rows: 2 },
        { type: 'longText', id: 'month.8', label: 'August', default: 'Hellebore, Anemone, Jonquil, King protea, Iceland poppy, Banksia, Magnolia, Wattle, Plum blossom, Silver dollar gum', maxLength: 300, rows: 2 },
        { type: 'longText', id: 'month.9', label: 'September', default: 'Ranunculus, Anemone, Tulip, Waratah, Iceland poppy, Sweet pea, Plum blossom, Wattle, Magnolia, Hellebore, Silver dollar gum', maxLength: 300, rows: 2 },
        { type: 'longText', id: 'month.10', label: 'October', default: 'Ranunculus, Tulip, Lilac, Iceland poppy, Sweet pea, Waratah, Kangaroo paw, Queen Anne’s lace, Silver dollar gum', maxLength: 300, rows: 2 },
        { type: 'longText', id: 'month.11', label: 'November', default: 'Peony, Ranunculus, Garden rose, Iceland poppy, Sweet pea, Queen Anne’s lace, Delphinium, Foxglove, Kangaroo paw, Silver dollar gum', maxLength: 300, rows: 2 },
        { type: 'longText', id: 'month.12', label: 'December', default: 'Hydrangea, Peony, Garden rose, Sunflower, Christmas lily, Kangaroo paw, Delphinium, Foxglove, Queen Anne’s lace, Silver dollar gum', maxLength: 300, rows: 2 },
      ],
    },
    {
      id: 'bouquet',
      label: 'The four bouquets',
      description: 'One bouquet for each season. A picture with a transparent background works best.',
      fields: [
        { type: 'text', id: 'bouquet.title', label: 'Heading', help: EMPHASIS, default: 'Tied, it comes to this.', maxLength: 70, required: true },
        { type: 'image', id: 'bouquet.summer', label: 'Summer', default: { src: '/photos/bouquet-summer-680.webp', alt: 'A loose hand-tied bouquet of blue hydrangea, apricot garden roses, violet delphinium and silver dollar gum, tied with twine', width: 680, height: 1026 }, aspectRatio: 0.66 },
        { type: 'text', id: 'bouquet.summer.list', label: 'In the summer bouquet', help: 'Names with commas between them.', default: 'Hydrangea, Garden rose, Delphinium, Silver dollar gum', maxLength: 160 },
        { type: 'image', id: 'bouquet.autumn', label: 'Autumn', default: { src: '/photos/bouquet-autumn-680.webp', alt: 'A loose hand-tied bouquet of burgundy dahlias, bronze chrysanthemums, rosehip branches and silver dollar gum, tied with twine', width: 680, height: 1026 }, aspectRatio: 0.66 },
        { type: 'text', id: 'bouquet.autumn.list', label: 'In the autumn bouquet', default: 'Dahlia, Chrysanthemum, Rosehip, Silver dollar gum', maxLength: 160 },
        { type: 'image', id: 'bouquet.winter', label: 'Winter', default: { src: '/photos/bouquet-winter-680.webp', alt: 'A loose hand-tied bouquet of a pink king protea, orange banksia, plum hellebores, violet anemones and silver dollar gum, tied with twine', width: 680, height: 1026 }, aspectRatio: 0.66 },
        { type: 'text', id: 'bouquet.winter.list', label: 'In the winter bouquet', default: 'King protea, Banksia, Hellebore, Anemone, Silver dollar gum', maxLength: 160 },
        { type: 'image', id: 'bouquet.spring', label: 'Spring', default: { src: '/photos/bouquet-spring-680.webp', alt: 'A loose hand-tied bouquet of peach ranunculus, sweet peas in lilac, pink and maroon, and orange, coral and white Iceland poppies, tied with twine', width: 680, height: 1026 }, aspectRatio: 0.66 },
        { type: 'text', id: 'bouquet.spring.list', label: 'In the spring bouquet', default: 'Ranunculus, Sweet pea, Iceland poppy', maxLength: 160 },
      ],
    },
    {
      id: 'work',
      label: 'The work',
      description: 'Three jobs at three sizes, each with a Book link for the service you name.',
      fields: [
        { type: 'text', id: 'work.big.title', label: 'Large: heading', default: 'This big.', maxLength: 24, required: true },
        { type: 'longText', id: 'work.big.text', label: 'Large: text', default: 'A ceremony in a Yarra Valley paddock, last week of November. Delphinium, foxglove, peonies, garden roses, Queen Anne’s lace and gum, built on the grass that morning.', maxLength: 240 },
        { type: 'image', id: 'work.big.photo', label: 'Large: picture', default: { src: '/photos/work-ceremony-720.webp', alt: 'A grass aisle between two banks of delphinium, foxglove, peonies and Queen Anne’s lace, taller than the wooden chairs behind them, under old gum trees', width: 720, height: 405 }, aspectRatio: 1.78 },
        { type: 'text', id: 'work.big.service', label: 'Large: Book link for', help: 'A service’s name. Empty: no link.', default: 'Wedding Flowers Consultation', maxLength: 80 },
        { type: 'text', id: 'work.long.title', label: 'Long: heading', default: 'This long.', maxLength: 24, required: true },
        { type: 'longText', id: 'work.long.text', label: 'Long: text', default: 'An autumn dinner table, end to end: dahlias, chrysanthemums, rosehip, oak leaf and gum laid straight on the linen, low enough to talk over.', maxLength: 240 },
        { type: 'image', id: 'work.long.photo', label: 'Long: picture', default: { src: '/photos/work-table-1760.webp', alt: 'A long dinner table seen from above, a garland of burgundy dahlias, bronze chrysanthemums, rosehips and oak leaves running the whole length between the plates', width: 1760, height: 670 }, aspectRatio: 2.62 },
        { type: 'text', id: 'work.long.service', label: 'Long: Book link for', default: 'Event Flowers Consultation', maxLength: 80 },
        { type: 'text', id: 'work.small.title', label: 'Small: heading', default: 'This small.', maxLength: 24, required: true },
        { type: 'longText', id: 'work.small.text', label: 'Small: text', default: 'A few sweet peas in a jam jar.', maxLength: 160 },
        { type: 'image', id: 'work.small.photo', label: 'Small: picture', default: { src: '/photos/work-jar-520.webp', alt: 'A few sweet peas in lilac, pink, white and maroon in a small jam jar on the corner of a green table', width: 520, height: 650 }, aspectRatio: 0.8 },
        { type: 'text', id: 'work.small.service', label: 'Small: Book link for', default: 'One-Off Bouquet Chat', maxLength: 80 },
      ],
    },
    {
      id: 'services',
      label: 'Consultations and prices',
      description: 'The heading above your services. The services themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', help: EMPHASIS, default: 'Come and talk, or come and make.', maxLength: 80, required: true },
        { type: 'longText', id: 'services.note', label: 'Text under the list', default: 'Wedding and event flowers are priced after we have talked. You get a written list with a total before you decide anything.', maxLength: 240 },
        { type: 'image', id: 'services.photo', label: 'Picture', default: { src: '/photos/hands-900.webp', alt: 'Two hands pulling twine tight round the spiral of stems of a bouquet of roses and hydrangea', width: 900, height: 1125 }, aspectRatio: 0.8 },
      ],
    },
    {
      id: 'steps',
      label: 'From talk to flowers',
      description: 'Four steps, drawn as one peony opening.',
      fields: [
        { type: 'text', id: 'steps.title', label: 'Heading', help: EMPHASIS, default: 'We buy them shut.', maxLength: 60, required: true },
        { type: 'text', id: 'steps.1.title', label: 'Step one', default: 'We talk', maxLength: 40, required: true },
        { type: 'longText', id: 'steps.1.text', label: 'Step one: text', default: 'The date, the place, what you love, what you can’t stand and what you want to spend.', maxLength: 180 },
        { type: 'text', id: 'steps.2.title', label: 'Step two', default: 'You get a list', maxLength: 40, required: true },
        { type: 'longText', id: 'steps.2.text', label: 'Step two: text', default: 'Every arrangement written down with its flowers, its size and its price. Cross things out. We expect it.', maxLength: 180 },
        { type: 'text', id: 'steps.3.title', label: 'Step three', default: 'We buy in bud', maxLength: 40, required: true },
        { type: 'longText', id: 'steps.3.text', label: 'Step three: text', default: 'Market is before dawn, three days ahead. Everything stands in deep water in the cool room and opens on our clock.', maxLength: 180 },
        { type: 'text', id: 'steps.4.title', label: 'Step four', default: 'They open on the day', maxLength: 40, required: true },
        { type: 'longText', id: 'steps.4.text', label: 'Step four: text', default: 'We load the van, build it on site and come back for the buckets when everyone has gone home.', maxLength: 180 },
      ],
    },
    {
      id: 'budget',
      label: 'Budget notes',
      description: 'Plain advice about money. A flower’s name in *asterisks* gets its picture beside it.',
      fields: [
        { type: 'text', id: 'budget.title', label: 'Heading', help: EMPHASIS, default: 'Where the money goes', maxLength: 60, required: true },
        { type: 'longText', id: 'budget.text', label: 'Notes', help: 'One note per line.', default: 'Put it where people stand still: the ceremony and the table you sit at.\nA few *garden rose* heads get looked at. *Silver dollar gum* does the filling.\nOne kind in thirty jars costs less than ten kinds in one vase, and looks braver.\nA branch of *magnolia* fills a corner that would take forty tulips.\nAsk for a colour. *Peony* in March means air freight; a *dahlia* means a farm an hour away.', maxLength: 900, rows: 7 },
        { type: 'image', id: 'budget.photo', label: 'Picture', default: { src: '/photos/bench-1200.webp', alt: 'A wet timber workbench in a brick studio with buckets of delphinium, sunflowers, lilies in bud, kangaroo paw and gum, hydrangeas and roses on the floor beside it', width: 1200, height: 800 }, aspectRatio: 1.5 },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', help: EMPHASIS, default: 'Before you book', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'questions.list',
          label: 'Questions and answers',
          itemLabel: 'Question',
          maxItems: 10,
          fields: [
            { type: 'text', id: 'q', label: 'Question', default: '', maxLength: 120, required: true },
            { type: 'longText', id: 'a', label: 'Answer', default: '', maxLength: 500, required: true },
          ],
          default: [
            { q: 'How early should we talk?', a: 'For a wedding, as soon as you have a date and a place. For a table or a party, a month is comfortable. For one bunch, a few days is plenty.' },
            { q: 'What should I bring?', a: 'The date, the address and how many tables. Pictures help, especially of flowers you don’t like. A scrap of dress or napkin fabric tells us more than a colour name.' },
            { q: 'What if my flower isn’t in season?', a: 'We’ll say so and show you what does the same job that month. Imported stems exist, and we’ll tell you what they cost before you choose them.' },
            { q: 'What happens at a table trial?', a: 'We build one place setting or one centrepiece at full size, with your linen if you bring it, and change it until you like it. You keep the flowers.' },
            { q: 'Do I need to know anything for the bench session?', a: 'No. You stand next to one florist, choose from that week’s buckets, learn the spiral and take home what you made.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The booking section and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'Bring us a date.', maxLength: 60, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'Sit down at the bench in Collingwood, with whatever is in the buckets that morning.', maxLength: 240 },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'The window on Smith Street', maxLength: 60, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'Tram 86 stops almost outside. There’s a loading bay on the side street if you’re carrying vases.', maxLength: 320 },
        { type: 'image', id: 'visit.photo', label: 'Picture', default: { src: '/photos/window-960.webp', alt: 'Old bottles and jugs on a deep timber window sill, most with one summer flower, and a street of brick terraces and a plane tree behind the glass', width: 960, height: 1200 }, aspectRatio: 0.8 },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'Flowers for weddings, tables and Tuesdays.', maxLength: 90 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Posy & Thistle · Seasonal wedding and event flowers, Melbourne', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'Seasonal flowers for weddings, tables and one-off bouquets in Collingwood, Melbourne. See what is in season each month and book a consultation online.', maxLength: 170, required: true },
      ],
    },
  ],
});
