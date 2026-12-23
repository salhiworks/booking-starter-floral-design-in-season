import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import type { SiteValues } from '../lib/content';
import { MONTHS, monthName, yearRows } from '../lib/season';
import type { YearRow } from '../lib/season';
import { Cut } from './Cut';
import { Emphasis } from './Emphasis';

const spoken = (row: YearRow, locale: string) =>
  row.months.size === 12 ? 'all year' : row.start === row.end ? monthName(row.start, locale) : `${monthName(row.start, locale)} to ${monthName(row.end, locale)}`;

/**
 * The same twelve lists the other way round: every flower as one stem lying across the year, its head where its season ends.
 * A season that runs over New Year leaves on the right and comes back on the left. The chosen month is the lit column.
 */
export function Year({ values, month, locale }: { values: SiteValues; month: number; locale: string }) {
  const rows = useMemo(() => yearRows(values), [values]);
  const half = Math.ceil(rows.length / 2);
  return (
    <section id="season" className="year" aria-labelledby="season-title">
      <div className="year__say">
        <h2 id="season-title">
          <Emphasis text={values['season.title']} />
        </h2>
        <p>{values['season.intro']}</p>
      </div>
      <div className="year__charts">
        {[rows.slice(0, half), rows.slice(half)].map((part, side) => (
          <div className="chart" key={side} style={{ '--m': month } as CSSProperties}>
            <div className="chart__months" aria-hidden="true">
              {MONTHS.map((m) => (
                <span key={m} className={m === month ? 'is-on' : undefined}>
                  <span className="chart__short">{monthName(m, locale, 'short').slice(0, 3)}</span>
                  <span className="chart__letter">{monthName(m, locale, 'narrow')}</span>
                </span>
              ))}
            </div>
            <ul role="list">
              {part.map((row) => (
                <li key={row.name} className={row.months.has(month) ? 'is-in' : undefined} style={{ '--c': row.flower?.colour ?? '#fffbef' } as CSSProperties}>
                  <span className="chart__name">{row.name}</span>
                  <span className="sr-only">: {spoken(row, locale)}</span>
                  <span className="chart__lane" aria-hidden="true">
                    {row.runs.map((run) => (
                      <span
                        className={`chart__run${run.to === row.end ? ' has-head' : ''}${run.to === 12 && row.end !== 12 ? ' goes-on' : ''}${run.from === 1 && row.start !== 1 ? ' comes-back' : ''}`}
                        key={run.from}
                        style={{ '--a': run.from - 1, '--b': run.to } as CSSProperties}
                      >
                        {run.to === row.end && row.flower && (
                          <span className="chart__head">
                            <Cut flower={row.flower} sizes="60px" />
                          </span>
                        )}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
