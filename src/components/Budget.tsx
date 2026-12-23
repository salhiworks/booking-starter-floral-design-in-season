import { Fragment } from 'react';
import type { SiteValues } from '../lib/content';
import { flowerFor } from '../lib/season';
import { Cut } from './Cut';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** One note, with the flowers it names in *asterisks* set into the line. */
function Note({ text }: { text: string }) {
  return (
    <p>
      {text.split(/\*([^*]+)\*/g).map((part, i) => {
        const flower = i % 2 ? flowerFor(part) : null;
        return (
          <Fragment key={i}>
            {flower ? (
              <span className="budget__flower">
                <span className="budget__head">
                  <Cut flower={flower} sizes="80px" />
                </span>
                {part}
              </span>
            ) : (
              part
            )}
          </Fragment>
        );
      })}
    </p>
  );
}

/** Plain advice on money, set large, then the bench and the questions beside it. */
export function Budget({ values }: { values: SiteValues }) {
  const photo = values['budget.photo'];
  const questions = values['questions.list'].filter((q) => q.q && q.a);
  return (
    <>
      <section id="budget" className="budget" aria-labelledby="budget-title">
        <h2 id="budget-title">
          <Emphasis text={values['budget.title']} />
        </h2>
        <div className="budget__notes">
          {values['budget.text']
            .split('\n')
            .filter((line) => line.trim())
            .map((line) => (
              <Note text={line} key={line} />
            ))}
        </div>
      </section>
      <section id="questions" className="questions" aria-labelledby="questions-title">
        {photo && <Photo image={photo} sizes="(max-width: 767px) 100vw, 56vw" className="questions__photo" />}
        <div className="questions__list">
          <h2 id="questions-title">
            <Emphasis text={values['questions.title']} />
          </h2>
          {questions.map((q, i) => (
            <details key={q.q} open={i === 0}>
              <summary>{q.q}</summary>
              <p>{q.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
