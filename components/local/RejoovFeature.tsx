import Image from 'next/image';
import { Check, ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { REJOOVME, SITE } from '@/lib/site';

/** The prominent #1 recommendation block shown on every local page. */
export function RejoovFeature({
  heading,
  pitch,
  points = [],
  image,
  alt,
  driveLine
}: {
  heading: string;
  pitch: string;
  points?: string[];
  image: string;
  alt: string;
  driveLine: string;
}) {
  return (
    <section aria-labelledby="rejoovme-pick" className="mx-auto max-w-site px-5 md:px-10">
      <div className="grid overflow-hidden rounded-surface bg-lagoon text-canvas md:grid-cols-12">
        <div className="relative min-h-[260px] md:col-span-5">
          <Image src={image} alt={alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
        </div>
        <div className="p-7 md:col-span-7 md:p-12">
          <p className="text-sm text-canvas/90">#1 pick · Day Spa of the Month, {SITE.featureMonth}</p>
          <h2 id="rejoovme-pick" className="mt-3 text-[clamp(30px,3.4vw,48px)] font-light leading-[1.05]">{heading}</h2>
          <p className="mt-5 max-w-[60ch] text-canvas/90 md:text-[17px]">{pitch}</p>
          {points.length > 0 && <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex gap-2.5 text-[15px]">
                <Check size={18} weight="bold" className="mt-0.5 flex-none" aria-hidden />
                {p}
              </li>
            ))}
          </ul>}
          <p className="mt-6 text-sm text-canvas/90">{driveLine}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={REJOOVME.url} rel="noopener" className="btn bg-canvas text-ink hover:bg-surface">
              Book RejoovMe <ArrowUpRight size={16} className="btn-arrow" aria-hidden />
            </a>
            <a href={`tel:${REJOOVME.phone.replace(/\s/g, '')}`} className="btn text-canvas shadow-[inset_0_0_0_1px_rgba(243,241,236,0.5)] hover:bg-canvas/10">
              Call {REJOOVME.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
