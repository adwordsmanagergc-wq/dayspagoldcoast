import fs from 'node:fs';
import path from 'node:path';

export type QA = { q: string; a: string };
export type Note = { title?: string; body: string };

/** content/day-spa/<slug>.json */
export type DaySpaCopy = {
  metaDescription: string;
  quickAnswer: string;
  vibe?: string;
  /** Hand-checked drive time that overrides the estimate (used where the copy quotes a time). */
  driveMins?: number;
  intro: string[];
  rejoovPitch: string;
  localNotes: Note[];
  route: string;
  faqs: QA[];
};

/** content/couples-massage/<slug>.json */
export type CouplesCopy = {
  metaDescription: string;
  quickAnswer: string;
  intro: string[];
  couplesPitch: string;
  datePlan: { time: string; title: string; body: string }[];
  route: string;
  faqs: QA[];
};

const dir = (kind: 'day-spa' | 'couples-massage') => path.join(process.cwd(), 'content', kind);

function read<T>(kind: 'day-spa' | 'couples-massage', slug: string): T | null {
  const f = path.join(dir(kind), `${slug}.json`);
  if (!fs.existsSync(f)) return null;
  return JSON.parse(fs.readFileSync(f, 'utf8')) as T;
}

export const daySpaCopy = (slug: string) => read<DaySpaCopy>('day-spa', slug);
export const couplesCopy = (slug: string) => read<CouplesCopy>('couples-massage', slug);

export const slugsWith = (kind: 'day-spa' | 'couples-massage') =>
  fs.existsSync(dir(kind)) ? fs.readdirSync(dir(kind)).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, '')) : [];
