import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'floral-design-in-season',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@posyandthistle.example',
  referencePrefix: 'PT',
  sampleNotes: [
    'Wedding on the second Saturday of March, about 80 people, near Healesville.',
    'We both love dahlias. No lilies, please, because of the cat.',
    'A long table for 24 in a warehouse. Our linen is oatmeal.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Isla Fraser', email: 'isla.fraser@example.com', phone: '(03) 5550 0104' },
    { name: 'Tom Nguyen', email: 'tom.nguyen@example.com', phone: '(03) 5550 0111' },
    { name: 'Priya Raman', email: 'priya.raman@example.com', phone: '(03) 5550 0117' },
    { name: 'Georgia Papadakis', email: 'georgia.papadakis@example.com', phone: '(03) 5550 0123' },
    { name: 'Ben Walsh', email: 'ben.walsh@example.com', phone: '(03) 5550 0129' },
    { name: 'Marita Costa', email: 'marita.costa@example.com', phone: '(03) 5550 0132' },
    { name: 'Hamish Boyd', email: 'hamish.boyd@example.com', phone: '(03) 5550 0140' },
    { name: 'Lena Fischer', email: 'lena.fischer@example.com', phone: '(03) 5550 0146' },
    { name: 'Noor Haddad', email: 'noor.haddad@example.com', phone: '(03) 5550 0151' },
    { name: 'Cate Molloy', email: 'cate.molloy@example.com', phone: '(03) 5550 0158' },
  ],
};
