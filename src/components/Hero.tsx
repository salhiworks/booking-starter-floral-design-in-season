import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { MONTHS, monthName, ratioOf, stemFiles, stemsIn } from '../lib/season';
import type { MonthChoice, Stem } from '../lib/season';
import { durationLabel, durationSpoken, ordered, priceLabel } from '../lib/services';
import { Cut } from './Cut';
import { Emphasis } from './Emphasis';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  choice: MonthChoice;
  onBook: StartBooking;
}

/** How wide each capital of Vidaloka is, in ems: the month is set to fill the width whatever its length. */
const EM: Record<string, number> = { A: 0.604, B: 0.626, C: 0.612, E: 0.591, F: 0.527, G: 0.687, H: 0.734, I: 0.363, J: 0.401, L: 0.569, M: 0.876, N: 0.69, O: 0.704, P: 0.589, R: 0.629, S: 0.547, T: 0.602, U: 0.699, V: 0.642, Y: 0.595 };
/** Where a long month breaks on a phone. */
const BREAK: Record<string, number> = { JANUARY: 4, FEBRUARY: 5, AUGUST: 3, SEPTEMBER: 6, OCTOBER: 4, NOVEMBER: 5, DECEMBER: 5 };
const em = (s: string) => [...s].reduce((sum, c) => sum + (EM[c] ?? 0.65), 0);

/**
 * How high each flower stands, as a share of the whole height: low under the words on the left, a climb to the
 * right that never runs in a line. On phones and tablets the words are above, so it is an arch.
 */
const CLIMB = [0.46, 0.52, 0.44, 0.7, 0.9, 0.72, 1, 0.84];
const CLIMB_STACKED = [0.76, 0.94, 0.68, 1, 0.82, 0.96, 0.72, 0.88];
const ON_SCREEN = 8;

/** Wait until the new flowers can be painted, but never longer than `ms`. */
const ready = (stems: Stem[], ms: number) =>
  Promise.race([
    Promise.all(
      stems.map(({ flower }) => {
        const files = flower && stemFiles(flower.photo);
        if (!files) return null;
        const img = new Image();
        img.srcset = files.avif;
        img.sizes = '320px';
        return img.decode().catch(() => null);
      }),
    ),
    new Promise((done) => setTimeout(done, ms)),
  ]);

/**
 * The first screen: the month in letters that stand on the shelf, and that month's own flowers growing up between them.
 * The twelve months are real radio buttons (arrow keys work); choosing one sinks the old flowers and raises the new ones.
 */
export function Hero({ values, services, business, choice, onBook }: HeroProps) {
  const locale = business?.locale ?? 'en-AU';
  const { month, now, chosen, pick } = choice;
  const [shown, setShown] = useState(month);
  /** While the next month's flowers get ready, this month's go down. */
  const phase = month === shown ? 'up' : 'down';
  const turn = useRef(0);

  useEffect(() => {
    if (month === shown) return;
    const id = ++turn.current;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wait = calm ? Promise.resolve() : Promise.all([ready(stemsIn(values, month).slice(0, ON_SCREEN), 1200), new Promise((done) => setTimeout(done, 360))]);
    void wait.then(() => {
      if (id === turn.current) setShown(month);
    });
  }, [month, shown, values]);

  const stems = stemsIn(values, shown).slice(0, ON_SCREEN);
  const word = monthName(shown, locale).toUpperCase();
  const at = BREAK[word] ?? word.length;
  const lines = [word.slice(0, at), word.slice(at)].filter(Boolean);
  const first = services.status === 'ready' ? ordered(services.data)[0] : null;
  let letter = 0;

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__stage">
        <div className="hero__say">
          <h1 id="hero-title">
            <Emphasis text={values['hero.title']} />
          </h1>
          <p className="hero__intro">{values['hero.intro']}</p>
          <p className="hero__act">
            <a className="btn" href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
            </a>
            {first && (
              <span className="hero__cost">
                <span className="hero__cost-name">
                  {first.name}
                  <br />
                </span>
                <span aria-hidden="true">{durationLabel(first.durationMinutes)}</span>
                <span className="sr-only">{durationSpoken(first.durationMinutes)}</span>, {priceLabel(first, locale).toLowerCase()}
              </span>
            )}
          </p>
        </div>
        <div className={`scene${lines.length > 1 ? ' is-long' : ''}`} data-phase={phase} key={shown} style={{ '--em': em(word), '--n': stems.length } as CSSProperties} aria-hidden="true">
          <div className="word">
            {lines.map((line) => (
              <span className="word__line" key={line} style={{ '--em-line': em(line) } as CSSProperties}>
                {[...line].map((c) => {
                  const i = letter++;
                  return (
                    <span className={`word__letter${c === 'J' ? ' is-j' : ''}`} key={i} style={{ '--i': i } as CSSProperties}>
                      {c}
                    </span>
                  );
                })}
              </span>
            ))}
          </div>
          <div className="stems">
            {stems.map(({ name, flower }, i) => (
              <span
                className={`stem${flower?.bare && i >= stems.length * 0.4 ? ' is-front' : ''}`}
                key={name}
                style={{ '--i': i, '--v': CLIMB[Math.round((i * (CLIMB.length - 1)) / Math.max(1, stems.length - 1))], '--vp': CLIMB_STACKED[i], '--h': flower?.h, '--foot': flower?.foot, '--ratio': flower ? ratioOf(flower) : 0.4 } as CSSProperties}
              >
                {flower && <Cut flower={flower} eager sizes="(max-width: 767px) 240px, 320px" />}
              </span>
            ))}
          </div>
        </div>
      </div>
      <ul className="shelf" role="list" aria-label={`Flowers for ${monthName(shown, locale)}`} style={{ '--n': stems.length } as CSSProperties}>
        {stems.map(({ name }) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <fieldset className="months">
        <legend className="sr-only">Show the flowers for</legend>
        {MONTHS.map((m) => (
          <label className={`months__one${m === month ? ' is-on' : ''}`} key={m}>
            <input type="radio" name="month" className="sr-only" aria-label={`${monthName(m, locale)}${m === now ? ', this month' : ''}`} value={m} checked={m === month} onChange={() => pick(m)} />
            <span className="months__long" aria-hidden="true">{monthName(m, locale)}</span>
            <span className="months__short" aria-hidden="true">
              {monthName(m, locale, 'short').slice(0, 3)}
            </span>
            {m === now && <span className="months__now" aria-hidden="true">now</span>}
          </label>
        ))}
      </fieldset>
      <p className="sr-only" role="status">
        {chosen ? `${monthName(shown, locale)}: ${stems.map((s) => s.name).join(', ')}` : ''}
      </p>
    </section>
  );
}
