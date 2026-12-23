import type { Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { monthName, monthsOf, names, seasonOf } from '../lib/season';
import { serviceFor } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** The chosen month's season as one tied bouquet, as tall as the screen, with what is in it set beside it. */
export function Tied({ values, services, month, locale, onBook }: { values: SiteValues; services: Service[]; month: number; locale: string; onBook: StartBooking }) {
  const half = values['season.half'];
  const season = seasonOf(month, half);
  const span = monthsOf(season, half);
  const image = values[`bouquet.${season}`];
  const service = serviceFor(services, values['work.small.service']);
  return (
    <section id="bouquet" className="tied" aria-labelledby="bouquet-title">
      {image && <Photo key={season} image={image} sizes="(max-width: 767px) 88vw, 46vw" className="tied__bouquet" />}
      <div className="tied__say">
        <h2 id="bouquet-title">
          <Emphasis text={values['bouquet.title']} />
        </h2>
        <p className="tied__when">
          {season[0].toUpperCase() + season.slice(1)}, {monthName(span[0], locale)} to {monthName(span[span.length - 1], locale)}
        </p>
        <ul role="list" className="tied__list">
          {names(values[`bouquet.${season}.list`]).map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        {service && (
          <a className="line-link" href="#book" onClick={bookLink(onBook, service.id)}>
            Book: {service.name}
          </a>
        )}
      </div>
    </section>
  );
}
