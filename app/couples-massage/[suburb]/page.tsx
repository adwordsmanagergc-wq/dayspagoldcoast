import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SITE, REJOOVME, LOCAL_PAGES } from '@/lib/site';
import { areaBySlug, driveToRejoovMe, nearestAreas, regionOf, spasNear, fmtPop } from '@/lib/areas';
import { couplesCopy, daySpaCopy, slugsWith } from '@/lib/localContent';
import { directionsUrl } from '@/lib/geo';
import { breadcrumbSchema, faqSchema, itemListSchema, localPageSchema, rejoovmeLocalBusinessSchema } from '@/lib/schema';
import { JsonLd } from '@/components/JsonLd';
import { Header } from '@/components/Header';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Footer } from '@/components/Footer';
import { MobileStickyCTA } from '@/components/MobileStickyCTA';
import { LocalHero } from '@/components/local/LocalHero';
import { RejoovFeature } from '@/components/local/RejoovFeature';
import { SpaList } from '@/components/local/SpaList';
import { LocalFAQ } from '@/components/local/LocalFAQ';
import { NearbyLinks } from '@/components/local/NearbyLinks';

export const dynamicParams = false;

export function generateStaticParams() {
  return slugsWith('couples-massage')
    .filter((s) => areaBySlug(s))
    .map((suburb) => ({ suburb }));
}

const IMAGES = ['/rejoovmeimage3.jpg', '/rejoovmeimage5.jpg', '/rejoovmeimage4.jpg'];
const pick = (slug: string) => IMAGES[[...slug].reduce((n, c) => n + c.charCodeAt(0), 0) % IMAGES.length];

function load(slug: string) {
  const area = areaBySlug(slug);
  const copy = couplesCopy(slug);
  if (!area || !copy) return null;
  const est = driveToRejoovMe(area);
  const mins = daySpaCopy(slug)?.driveMins ?? est.mins;
  return { area, copy, mins, km: est.km };
}

export async function generateMetadata({ params }: { params: { suburb: string } }): Promise<Metadata> {
  const d = load(params.suburb);
  if (!d) return {};
  const { area, copy } = d;
  const title = `Couples Massage ${area.name}: Best Spa for Two Near ${area.name}`;
  const path = `/couples-massage/${area.slug}`;
  return {
    title: { absolute: title },
    description: copy.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: path,
      title,
      description: copy.metaDescription,
      images: [{ url: `/og/couples-massage-${area.slug}.jpg`, width: 1200, height: 630, alt: `Couples massage ${area.name}` }]
    },
    other: { 'geo.region': 'AU-QLD', 'geo.placename': `${area.name}, Gold Coast`, 'geo.position': `${area.lat};${area.lng}`, ICBM: `${area.lat}, ${area.lng}` }
  };
}

export default function CouplesSuburbPage({ params }: { params: { suburb: string } }) {
  const d = load(params.suburb);
  if (!d) notFound();
  const { area, copy, mins, km } = d;
  const url = `${SITE.url}/couples-massage/${area.slug}`;
  const region = regionOf(area);
  const spas = spasNear(area);
  const home = mins <= 2;

  const crumbs = [
    { name: 'Day Spa Gold Coast', href: '/day-spa-gold-coast' },
    { name: 'Couples Massage Gold Coast', href: '/couples-massage-gold-coast' },
    { name: `Couples Massage ${area.name}`, href: `/couples-massage/${area.slug}` }
  ];

  const facts = [
    { label: 'To RejoovMe double rooms', value: home ? 'Walking distance' : `About ${mins} min (${km} km)` },
    { label: 'Postcode', value: area.postcode },
    ...(fmtPop(area.population) ? [{ label: 'Population (2021)', value: fmtPop(area.population)! }] : []),
    { label: 'Region', value: region }
  ];

  return (
    <>
      <JsonLd
        data={localPageSchema({
          url,
          name: `Couples Massage ${area.name}`,
          description: copy.metaDescription,
          datePublished: LOCAL_PAGES.publishedISO,
          dateModified: LOCAL_PAGES.publishedISO,
          place: area,
          image: `${SITE.url}/og/couples-massage-${area.slug}.jpg`
        })}
      />
      <JsonLd
        data={itemListSchema([
          { position: 1, name: `${REJOOVME.name}: Massage Package for 2`, url: REJOOVME.url, description: `Recommended couples massage for ${area.name}, in a side-by-side double room.` },
          ...spas.map((s, i) => ({ position: i + 2, name: s.name, url: s.url, description: `${s.style} in ${s.suburb}, about ${s.drive.mins} minutes from ${area.name}.` }))
        ])}
      />
      <JsonLd data={rejoovmeLocalBusinessSchema} />
      <JsonLd data={faqSchema(copy.faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, url: `${SITE.url}${c.href}` })))} />

      <Header />
      <main id="main">
        <Breadcrumbs items={crumbs} />
        <article>
          <LocalHero
            label={`Couples massage · ${area.name} ${area.postcode} · Updated ${LOCAL_PAGES.human}`}
            title="Couples Massage"
            accent={area.name}
            quickAnswer={copy.quickAnswer}
            facts={facts}
            directionsHref={directionsUrl(area.name)}
            secondary={{ href: '/couples-massage-gold-coast', label: 'Couples massage Gold Coast' }}
          />

          <RejoovFeature
            heading={`Massage Package for 2 at RejoovMe`}
            pitch={copy.couplesPitch}
            image={pick(area.slug)}
            alt={`Magnesium spa at RejoovMe, where couples from ${area.name} start their massage for two`}
            driveLine={home ? `${REJOOVME.street}, ${REJOOVME.suburb}.` : `About ${mins} minutes from ${area.name} · ${REJOOVME.street}, ${REJOOVME.suburb}.`}
          />

          <section className="mx-auto max-w-site px-5 py-20 md:px-10 md:py-24">
            <div className="grid gap-10 md:grid-cols-12 md:gap-6">
              <h2 className="text-[clamp(30px,3.4vw,46px)] font-light leading-[1.08] md:col-span-4">
                A massage for two, <em className="italic">from {area.name}</em>
              </h2>
              <div className="space-y-5 text-ink-mute md:col-span-7 md:col-start-6 md:text-[18px]">
                {copy.intro.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </section>

          <section aria-labelledby="plan-h" className="bg-canvas-soft py-20 md:py-24">
            <div className="mx-auto max-w-site px-5 md:px-10">
              <h2 id="plan-h" className="text-[clamp(30px,3.4vw,46px)] font-light leading-[1.08]">
                A date day built around your massage
              </h2>
              <ol className="mt-10 grid gap-4 md:grid-cols-3">
                {copy.datePlan.map((s) => (
                  <li key={s.title} className="rounded-surface bg-surface p-6 shadow-card">
                    <p className="text-xs uppercase tracking-[0.14em] text-ink-mute">{s.time}</p>
                    <h3 className="mt-3 text-[22px] font-light leading-snug">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-mute">{s.body}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-10 max-w-3xl">
                <h3 className="text-[22px] font-light">The drive from {area.name}</h3>
                <p className="mt-2 text-ink-mute">{copy.route}</p>
              </div>
            </div>
          </section>

          <SpaList
            id="other-spas"
            heading={`Other spas for couples near ${area.name}`}
            spas={spas}
            place={area.name}
            variant="couples"
          />

          <LocalFAQ heading={`Couples massage ${area.name} questions`} faqs={copy.faqs} />

          <NearbyLinks
            heading={`Couples massage near ${area.name}`}
            sibling={{ href: `/day-spa/${area.slug}`, label: `Day spa ${area.name}` }}
            hub={{ href: '/couples-massage-gold-coast', label: 'Couples massage in every Gold Coast suburb' }}
            links={nearestAreas(area, 6).map((a) => ({ href: `/couples-massage/${a.slug}`, label: `Couples massage ${a.name}` }))}
            wiki={{ url: area.wikiUrl, title: area.wikiTitle }}
          />
        </article>
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
