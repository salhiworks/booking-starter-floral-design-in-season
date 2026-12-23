import type { Preset } from '@profitstudio/booking-engine';

/**
 * This business's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one consultation or bench session with one florist, for one client (or one couple).
 * Never an order: no flowers are sold, delivered or paid for here. Requests wait for the florist (autoConfirm
 * false), because a week with a big wedding in it has no free afternoons. Fridays are closed: that is when weddings are made.
 */
export const sitePreset = {
  id: 'floral-design',
  label: 'Floral Design Studio',
  terminology: { customer: 'client', customers: 'clients', booking: 'consultation', bookings: 'consultations' },
  previewBusiness: {
    name: 'Sample Business',
    currency: 'AUD',
    locale: 'en-AU',
    contact: { email: 'hello@example.com', phone: '(03) 5550 0117', address: '100 Example Street' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 1440,
    maxAdvanceDays: 90,
    autoConfirm: false,
    requirePhone: false,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  workingHours: [
    { weekday: 2, start: '08:00', end: '16:00' },
    { weekday: 3, start: '08:00', end: '16:00' },
    { weekday: 4, start: '08:00', end: '16:00' },
    { weekday: 6, start: '09:00', end: '13:00' },
  ],
  services: [
    {
      name: 'Wedding Flowers Consultation',
      description: 'The whole day, from what you carry to what stands on the tables. We go through your date, the place and a budget. Good for: a wedding with a date',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Event Flowers Consultation',
      description: 'A dinner, a launch, a wake, a sixtieth. How many tables, how long they have to last, who sets up. Good for: anything with tables',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'One-Off Bouquet Chat',
      description: 'One bunch for one person. Tell us who it’s for and we’ll show you what’s in the buckets. Good for: a single bouquet',
      durationMinutes: 20,
      bufferAfterMinutes: 10,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Table Trial',
      description: 'One centrepiece or one place setting, built at full size while you watch and changed until it’s right. You keep the flowers. Good for: couples who need to see it',
      durationMinutes: 90,
      bufferAfterMinutes: 30,
      priceCents: 18000,
      priceFrom: false,
    },
    {
      name: 'Arrange It With Me',
      description: 'You and one florist at the bench. Choose your stems, learn the spiral, tie it and take it home. Good for: learning by doing',
      durationMinutes: 90,
      bufferAfterMinutes: 30,
      priceCents: 14000,
      priceFrom: false,
    },
  ],
} satisfies Preset;
