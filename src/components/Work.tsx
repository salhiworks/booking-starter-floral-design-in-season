import type { Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { serviceFor } from '../lib/services';
import { Photo } from './Photo';

/** Three jobs at the size of the job: the picture and its words are large, long and small. */
export function Work({ values, services, onBook }: { values: SiteValues; services: Service[]; onBook: StartBooking }) {
  const book = (name: string) => {
    const service = serviceFor(services, name);
    return service ? (
      <a className="line-link" href="#book" onClick={bookLink(onBook, service.id)}>
        Book: {service.name}
      </a>
    ) : null;
  };
  const { 'work.big.photo': big, 'work.long.photo': long, 'work.small.photo': small } = values;
  const bundledTable = long?.src === '/photos/work-table-1760.webp';
  return (
    <div id="work" className="work">
      <section className="big" aria-labelledby="big-title">
        {big && <Photo image={big} sizes="100vw" className="big__photo" />}
        <h2 id="big-title">{values['work.big.title']}</h2>
        <div className="big__text">
          <p>{values['work.big.text']}</p>
          {book(values['work.big.service'])}
        </div>
      </section>
      <section className="long" aria-labelledby="long-title">
        <h2 id="long-title" aria-label={values['work.long.title']}>
          <span aria-hidden="true">
            {[...values['work.long.title']].map((c, i) => (
              <span key={i}>{c === ' ' ? '\u00a0' : c}</span>
            ))}
          </span>
        </h2>
        {long && (
          <Photo
            image={long}
            sizes="100vw"
            className="long__photo"
            small={bundledTable ? { key: '/photos/work-table-tall-600.webp', media: '(max-width: 767px)', sizes: '44vw' } : undefined}
          />
        )}
        <div className="long__text">
          <p>{values['work.long.text']}</p>
          {book(values['work.long.service'])}
        </div>
      </section>
      <section className="small" aria-labelledby="small-title">
        {small && <Photo image={small} sizes="180px" className="small__photo" />}
        <div className="small__text">
          <h2 id="small-title">{values['work.small.title']}</h2>
          <p>{values['work.small.text']}</p>
          {book(values['work.small.service'])}
        </div>
      </section>
    </div>
  );
}
