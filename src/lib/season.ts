import { useCallback, useState } from 'react';
import { todayInTimeZone } from '@profitstudio/booking-engine';
import { FLOWERS } from '../content/flowers';
import type { Flower } from '../content/flowers';
import { PHOTO_VARIANTS } from '../content/photoVariants';
import { SITE } from '../site.config';
import type { SiteValues } from './content';

/** The months, 1–12. Everything seasonal on the page is read from the owner's twelve lists (Website → What's in season). */
export const MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;
export type Month = (typeof MONTHS)[number];

/** A month's name in the business's language. */
export const monthName = (month: number, locale: string, style: 'long' | 'short' | 'narrow' = 'long'): string =>
  new Intl.DateTimeFormat(locale, { month: style, timeZone: 'UTC' }).format(Date.UTC(2026, month - 1, 15));

export interface Stem {
  name: string;
  /** Null when the owner names a flower this website has no picture of. */
  flower: Flower | null;
}

const plain = (s: string) =>
  s
    .normalize('NFKD')
    .replace(/[^\p{L}\s]/gu, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
const BY_NAME = new Map(Object.entries(FLOWERS).map(([name, flower]) => [plain(name), flower]));

/** The picture for a name as the owner wrote it: "Peonies", "peony" and "Peony" are the same flower. */
export function flowerFor(name: string): Flower | null {
  const n = plain(name);
  return BY_NAME.get(n) ?? BY_NAME.get(n.replace(/ies$/, 'y')) ?? BY_NAME.get(n.replace(/s$/, '')) ?? BY_NAME.get(n.replace(/es$/, '')) ?? null;
}

export const names = (list: string): string[] => list.split(/[,\n]/).map((s) => s.trim()).filter(Boolean);

/** What the owner lists for one month, in their order. */
export const stemsIn = (values: SiteValues, month: number): Stem[] =>
  names(String((values as Record<string, unknown>)[`month.${month}`] ?? '')).map((name) => ({ name, flower: flowerFor(name) }));

export type Season = 'summer' | 'autumn' | 'winter' | 'spring';
const SOUTH: readonly Season[] = ['summer', 'autumn', 'winter', 'spring'];

/** December, January and February are summer in the southern half of the world and winter in the northern one. */
export const seasonOf = (month: number, half: string): Season => SOUTH[(Math.floor((month % 12) / 3) + (half === 'north' ? 2 : 0)) % 4];
export const monthsOf = (season: Season, half: string): number[] => [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter((m) => seasonOf(m, half) === season);

export interface YearRow extends Stem {
  /** Unbroken runs, January to December; a season over New Year is two runs. */
  runs: { from: number; to: number }[];
  /** The month the season starts in, and the one it ends in. */
  start: number;
  end: number;
  months: ReadonlySet<number>;
}

/** Every flower the twelve lists name, once, with the months it is listed in: the year chart. */
export function yearRows(values: SiteValues): YearRow[] {
  const seen = new Map<string, { stem: Stem; months: Set<number> }>();
  for (const m of MONTHS)
    for (const stem of stemsIn(values, m)) {
      const key = stem.flower?.photo ?? plain(stem.name);
      const row = seen.get(key) ?? { stem, months: new Set<number>() };
      row.months.add(m);
      seen.set(key, row);
    }
  const before = (m: number) => (m === 1 ? 12 : m - 1);
  const after = (m: number) => (m === 12 ? 1 : m + 1);
  return [...seen.values()]
    .map(({ stem, months }) => {
      const runs: YearRow['runs'] = [];
      for (const m of MONTHS)
        if (months.has(m)) {
          const last = runs[runs.length - 1];
          if (last && last.to === m - 1) last.to = m;
          else runs.push({ from: m, to: m });
        }
      const start: number = MONTHS.find((m) => months.has(m) && !months.has(before(m))) ?? 1;
      let end = start;
      while (months.has(after(end)) && after(end) !== start) end = after(end);
      return { ...stem, runs, start, end, months };
    })
    .sort((a, b) => Number(a.months.size === 12) - Number(b.months.size === 12) || a.start - b.start || a.months.size - b.months.size);
}

const KEYS = Object.keys(PHOTO_VARIANTS);
/** A flower's files (PHOTO_VARIANTS is keyed by one of them). */
export function stemFiles(photo: string) {
  const key = KEYS.find((k) => k.startsWith(`/photos/${photo}-`) && /^\d+\.webp$/.test(k.slice(photo.length + 9)));
  return key ? { src: key, ...PHOTO_VARIANTS[key] } : null;
}

export interface MonthChoice {
  month: number;
  /** The month it is now at the business. */
  now: number;
  /** True once the visitor has chosen a month themselves. */
  chosen: boolean;
  pick: (month: number) => void;
}

/** The page's one shared state: the month. It starts at the business's own current month. */
export function useMonth(): MonthChoice {
  const [now] = useState(() => Number(todayInTimeZone(SITE.timezone).slice(5, 7)));
  const [picked, setPicked] = useState<number | null>(null);
  const pick = useCallback((month: number) => setPicked(month), []);
  return { month: picked ?? now, now, chosen: picked !== null, pick };
}

/** Width over height of a flower's picture. */
export const ratioOf = (flower: Flower): number => {
  const files = stemFiles(flower.photo);
  return files ? files.width / files.height : 0.4;
};
