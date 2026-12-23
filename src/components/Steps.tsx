import type { CSSProperties } from 'react';
import { PHOTO_VARIANTS } from '../content/photoVariants';
import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';

/** The same peony at four stages, at one scale (h: its height next to the open one). */
const STAGES = [
  { photo: 'peony-bud', h: 0.786 },
  { photo: 'peony-soft', h: 0.869 },
  { photo: 'peony-cup', h: 0.919 },
  { photo: 'peony-open', h: 1 },
] as const;

/** From the first talk to the day: four steps, each one a little more open and a little wider than the last. */
export function Steps({ values }: { values: SiteValues }) {
  return (
    <section id="steps" className="steps" aria-labelledby="steps-title">
      <h2 id="steps-title">
        <Emphasis text={values['steps.title']} />
      </h2>
      <ol role="list">
        {STAGES.map(({ photo, h }, i) => {
          const key = Object.keys(PHOTO_VARIANTS).find((k) => k.startsWith(`/photos/${photo}-`));
          const files = key ? PHOTO_VARIANTS[key] : null;
          const n = (i + 1) as 1 | 2 | 3 | 4;
          return (
            <li key={photo} style={{ '--h': h } as CSSProperties}>
              {files && (
                <picture>
                  <source type="image/avif" srcSet={files.avif} sizes="(max-width: 767px) 160px, 400px" />
                  <img src={key} srcSet={files.webp} sizes="(max-width: 767px) 160px, 400px" alt="" width={files.width} height={files.height} loading="lazy" decoding="async" />
                </picture>
              )}
              <div>
                <h3>{values[`steps.${n}.title`]}</h3>
                <p>{values[`steps.${n}.text`]}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
