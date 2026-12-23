/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no flowers sold or delivered online, no payments online, no reminders, no choice of florist, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article. */
  place: 'the studio',
  /** Who does it, with its article. */
  provider: 'the florist',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the studio',
  /** Finishes "Times shown in Melbourne time, …". */
  zone: 'the studio’s local time',
  /** One booking, singular and plural, and with its article. A talk or a bench session: never an order. */
  booking: 'consultation',
  bookings: 'consultations',
  aBooking: 'a consultation',

  /** The steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'What for', title: 'Choose what it’s for' },
    time: { label: 'Day and time', title: 'Choose a day and a time' },
    details: { label: 'Your details', title: 'Tell us who’s coming' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Price',
  /** Said under a price that is not free. */
  payNote: 'Paid at the studio, not online',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price, agreed with you before anything begins',
  freeNote: 'No charge for the consultation. Flowers are priced afterwards, in writing',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: '',
  phoneHint: 'Only used if we need to reach you about this consultation.',
  notesLabel: 'Your date, and anything else',
  notesHint: 'The day you need flowers, the place, a flower you love. Please leave out card details and anything private.',

  /** Buttons. */
  confirmButton: 'Confirm my consultation',
  requestButton: 'Ask for this time',
  againButton: 'Book another consultation',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while the florist checks the week’s work',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the florist',
} as const;

/**
 * What to know or bring, shown once the booking is made, by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  const wait = pending ? 'Until we write back, this is a request, not a confirmed time.' : '';
  const bring = /trial/i.test(serviceName)
    ? 'Bring a napkin or a scrap of the linen if you have it.'
    : /arrange|make/i.test(serviceName)
      ? 'Wear shoes that don’t mind water.'
      : /consult|chat/i.test(serviceName)
        ? 'Bring your date, the address and any pictures. A phone is fine.'
        : '';
  return [wait, bring].filter(Boolean).join(' ');
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [
  { id: 'talk', label: 'To talk', test: /consult|chat|call|talk/i },
  { id: 'make', label: 'To make', test: /trial|arrange|make|bench|with me/i },
];
export const OTHER_GROUP = 'More';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'card',
  picker: 'cards',
};
