import Link from 'next/link';
import type { spasNear } from '@/lib/areas';

/**
 * Every other ranked spa, nearest to the suburb first; RejoovMe is featured
 * above this list. Rows are deliberately terse and lead with the page's own
 * drive time (and are phrased differently on couples pages) so the list does
 * not make suburb pages read alike.
 */
export function SpaList({
  id,
  heading,
  spas,
  place,
  variant = 'day-spa'
}: {
  id: string;
  heading: string;
  spas: ReturnType<typeof spasNear>;
  place: string;
  variant?: 'day-spa' | 'couples';
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="mx-auto max-w-site px-5 py-20 md:px-10 md:py-24">
      <h2 id={`${id}-h`} className="max-w-3xl text-[clamp(32px,4vw,56px)] font-light leading-[1.05]">{heading}</h2>
      <ol className="mt-10 grid gap-x-10 border-t border-hairline md:grid-cols-2">
        {spas.map((s) => (
          <li key={s.name} className="flex items-baseline gap-4 border-b border-hairline py-4">
            <span className="w-8 flex-none font-display text-xl font-light text-ink-mute">{s.rank}</span>
            {variant === 'day-spa' ? (
              <span className="min-w-0 flex-1">
                <span className="mr-2 text-sm text-lagoon">{s.drive.mins} min · {s.drive.kmExact} km</span>
                <a href={s.url} rel="nofollow noopener" target="_blank" className="text-[17px] text-ink hover:text-lagoon">{s.name}</a>
                <span className="block text-sm text-ink-mute">{s.suburb}</span>
              </span>
            ) : (
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-ink-mute">
                  {s.suburb} · {s.drive.kmExact} km, {s.drive.mins} min{s.tags.includes('couples') ? ' · suits couples' : ''}
                </span>
                <a href={s.url} rel="nofollow noopener" target="_blank" className="text-[17px] text-ink hover:text-lagoon">{s.name}</a>
              </span>
            )}
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-ink-mute">
        Numbers are overall ranks; times are estimated drives from {place}. Full reviews:{' '}
        <Link href="/day-spa-gold-coast#rankings" className="link">best day spa Gold Coast</Link>.
      </p>
    </section>
  );
}
