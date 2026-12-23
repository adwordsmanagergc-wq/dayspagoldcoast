import { ArrowUpRight, ArrowRight, MapPin } from '@phosphor-icons/react/dist/ssr';
import { REJOOVME } from '@/lib/site';

export type Fact = { label: string; value: string };

/** Answer-first hero for local pages: H1, a quotable direct answer, CTAs and a facts card. */
export function LocalHero({
  label,
  title,
  accent,
  quickAnswer,
  facts,
  directionsHref,
  secondary
}: {
  label: string;
  title: string;
  accent: string;
  quickAnswer: string;
  facts: Fact[];
  directionsHref: string;
  secondary: { href: string; label: string };
}) {
  return (
    <section className="mx-auto grid max-w-site gap-10 px-5 pb-16 pt-8 md:grid-cols-12 md:gap-6 md:px-10 md:pb-20 md:pt-10">
      <div className="md:col-span-7">
        <p className="label">{label}</p>
        <h1 className="mt-4 text-[clamp(44px,6.4vw,92px)] font-light leading-[0.98] tracking-[-0.03em]">
          {title} <em className="italic text-lagoon">{accent}</em>
        </h1>
        <p className="mt-7 max-w-[40rem] font-display text-[clamp(20px,2vw,26px)] font-light leading-[1.4] text-ink">{quickAnswer}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={REJOOVME.url} rel="noopener" className="btn btn-primary">
            Book RejoovMe <ArrowUpRight size={16} className="btn-arrow" aria-hidden />
          </a>
          <a href={secondary.href} className="btn btn-ghost">
            {secondary.label} <ArrowRight size={16} className="btn-arrow" aria-hidden />
          </a>
        </div>
      </div>
      <aside aria-label="Key facts" className="md:col-span-4 md:col-start-9">
        <dl className="divide-y divide-hairline rounded-surface bg-surface p-6 shadow-card">
          {facts.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0">
              <dt className="text-sm text-ink-mute">{f.label}</dt>
              <dd className="text-right text-[15px] text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
        <a href={directionsHref} target="_blank" rel="noopener" className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm text-lagoon underline underline-offset-4">
          <MapPin size={16} aria-hidden /> Directions to RejoovMe
        </a>
      </aside>
    </section>
  );
}
