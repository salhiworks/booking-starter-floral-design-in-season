import type { CSSProperties } from 'react';
import type { Flower } from '../content/flowers';
import { stemFiles } from '../lib/season';

/** One cut-out flower. Decorative: its name is always written beside it, so it has an empty text alternative. */
export function Cut({ flower, sizes, eager = false, className, style }: { flower: Flower; sizes: string; eager?: boolean; className?: string; style?: CSSProperties }) {
  const files = stemFiles(flower.photo);
  if (!files) return null;
  return (
    <picture>
      <source type="image/avif" srcSet={files.avif} sizes={sizes} />
      <img
        className={className}
        style={style}
        src={files.src}
        srcSet={files.webp}
        sizes={sizes}
        alt=""
        width={files.width}
        height={files.height}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  );
}
