import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, groups, priceLabel, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';
import { Photo } from './Photo';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/** Consultations on the open page, bench sessions on the green one under the hands: everything from the engine. */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-AU';
  const photo = values['services.photo'];
  return (
    <section id="prices" className="prices" aria-labelledby="services-title">
      <h2 id="services-title">
        <Emphasis text={values['services.title']} />
      </h2>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>We couldn’t load this list just now.</p>
        </Notice>
      )}
      {photo && <Photo image={photo} sizes="(max-width: 767px) 100vw, 40vw" className="prices__photo" />}
      {services.status === 'ready' &&
        groups(services.data).map((g, i) => (
          <div className={`prices__group${i === 0 ? ' is-first' : ' is-green'}`} key={g.id}>
            {g.label && <h3>{g.label}</h3>}
            <ul role="list">
              {g.services.map((s) => (
                <li key={s.id}>
                  <h4>{s.name}</h4>
                  <p className="prices__terms">
                    <strong>{priceLabel(s, locale)}</strong>
                    <span>
                      <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                      <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                    </span>
                  </p>
                  <p className="prices__what">{splitDescription(s.description).lead}</p>
                  <a className="line-link" href="#book" onClick={bookLink(onBook, s.id)}>
                    Book<span className="sr-only"> {s.name}</span>
                  </a>
                </li>
              ))}
            </ul>
            {i === 0 && values['services.note'] && <p className="prices__note">{values['services.note']}</p>}
          </div>
        ))}
    </section>
  );
}
