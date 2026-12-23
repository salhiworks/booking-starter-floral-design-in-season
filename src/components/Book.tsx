import { formatDate, formatTime } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { flowerFor, stemsIn } from '../lib/season';
import { ordered } from '../lib/services';
import { useNextTime } from '../lib/useNextTime';
import { BookingFallback } from './booking/BookingFallback';
import { Cut } from './Cut';
import { Emphasis } from './Emphasis';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  month: number;
  onRetry: () => void;
  onBook: StartBooking;
}

/** A red flower would be lost on the poppy ground. */
const reddish = (hex: string) => {
  const [red, green, blue] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return red - Math.max(green, blue) > 45;
};

/** #book: the closing invitation, with the next time that is really free. While booking is off it says how to book instead. */
export function Book({ values, business, services, month, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const b = business.status === 'ready' ? business.data : null;
  const last = b ? lastStep(b.policies.autoConfirm) : null;
  const first = services.status === 'ready' ? (ordered(services.data)[0] ?? null) : null;
  const next = useNextTime(b, first);
  const laid = stemsIn(values, month).map((s) => s.flower).find((f) => f && f.h >= 0.8 && !reddish(f.colour)) ?? flowerFor('Silver dollar gum');
  return (
    <section id="book" className="book" aria-labelledby="book-title">
      {laid && (
        <span className="book__laid" aria-hidden="true">
          <Cut flower={laid} sizes="320px" />
        </span>
      )}
      <h2 id="book-title">
        <Emphasis text={values['book.title']} />
      </h2>
      <div className="book__say">
        {values['book.intro'] && <p>{values['book.intro']}</p>}
        {ready ? (
          <>
            <a className="btn btn--pale" href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
            </a>
            {next && b && first && (
              <p className="book__next">
                Next free for a {first.name.toLowerCase()}: {formatDate(next.date, b.locale, { weekday: 'long', day: 'numeric', month: 'long' })}, {formatTime(next.slot.startsAt, b.timezone, b.locale)}
              </p>
            )}
            {last && <p>{last.text}</p>}
          </>
        ) : (
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        )}
      </div>
    </section>
  );
}
