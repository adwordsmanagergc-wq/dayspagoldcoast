import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE, REJOOVME, LOCAL_PAGES } from '@/lib/site';
import { areaBySlug, driveToRejoovMe, nearestAreas, regionOf, spasNear, fmtPop } from '@/lib/areas';
import { daySpaCopy, slugsWith } from '@/lib/localContent';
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
  return slugsWith('day-spa')
    .filter((s) => areaBySlug(s))
    .map((suburb) => ({ suburb }));
}

const IMAGES = ['/rejoovmeimage4.jpg', '/rejoovmeimage2.jpg', '/rejoovmeimage6.jpg', '/rejoovmeimage7.jpg'];
const pick = (slug: string) => IMAGES[[...slug].reduce((n, c) => n + c.charCodeAt(0), 0) % IMAGES.length];

function load(slug: string) {
  const area = areaBySlug(slug);
  const copy = daySpaCopy(slug);
  if (!area || !copy) return null;
  const est = driveToRejoovMe(area);
  const mins = copy.driveMins ?? est.mins;
  return { area, copy, mins, km: est.km };
}

export async function generateMetadata({ params }: { params: { suburb: string } }): Promise<Metadata> {
  const d = load(params.suburb);
  if (!d) return {};
  const { area, copy } = d;
  const title = `Day Spa ${area.name}: Best Day Spa Near ${area.name} (${SITE.year})`;
  const path = `/day-spa/${area.slug}`;
  return {
    title: { absolute: title },
    description: copy.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: path,
      title,
      description: copy.metaDescription,
      images: [{ url: `/og/day-spa-${area.slug}.jpg`, width: 1200, height: 630, alt: `Day Spa ${area.name}` }]
    },
    other: { 'geo.region': 'AU-QLD', 'geo.placename': `${area.name}, Gold Coast`, 'geo.position': `${area.lat};${area.lng}`, ICBM: `${area.lat}, ${area.lng}` }
  };
}

export default function DaySpaSuburbPage({ params }: { params: { suburb: string } }) {
  const d = load(params.suburb);
  if (!d) notFound();
  const { area, copy, mins, km } = d;
  const url = `${SITE.url}/day-spa/${area.slug}`;
  const region = regionOf(area);
  const spas = spasNear(area);
  const home = mins <= 2;

  const crumbs = [
    { name: 'Day Spa Gold Coast', href: '/day-spa-gold-coast' },
    { name: 'Day Spas by Suburb', href: '/day-spa' },
    { name: `Day Spa ${area.name}`, href: `/day-spa/${area.slug}` }
  ];

  const facts = [
    { label: 'Drive to RejoovMe', value: home ? 'Walking distance' : `About ${mins} min (${km} km)` },
    { label: 'Postcode', value: area.postcode },
    ...(fmtPop(area.population) ? [{ label: 'Population (2021)', value: fmtPop(area.population)! }] : []),
    { label: 'Area type', value: `${area.type}, City of Gold Coast` },
    { label: 'Region', value: region }
  ];

  return (
    <>
      <JsonLd
        data={localPageSchema({
          url,
          name: `Day Spa ${area.name}`,
          description: copy.metaDescription,
          datePublished: LOCAL_PAGES.publishedISO,
          dateModified: LOCAL_PAGES.publishedISO,
          place: area,
          image: `${SITE.url}/og/day-spa-${area.slug}.jpg`
        })}
      />
      <JsonLd
        data={itemListSchema([
          { position: 1, name: REJOOVME.name, url: REJOOVME.url, description: `Recommended day spa for ${area.name}, ${home ? 'in the suburb itself' : `about ${mins} minutes away`}.` },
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
            label={`${region} · ${area.postcode} · Updated ${LOCAL_PAGES.human}`}
            title="Day Spa"
            accent={area.name}
            quickAnswer={copy.quickAnswer}
            facts={facts}
            directionsHref={directionsUrl(area.name)}
            secondary={{ href: '/day-spa-gold-coast', label: 'All Gold Coast day spas' }}
          />

          <RejoovFeature
            heading={home ? `RejoovMe, right here in ${area.name}` : `RejoovMe: the best day spa near ${area.name}`}
            pitch={copy.rejoovPitch}
            image={pick(area.slug)}
            alt={`Inside RejoovMe Skin Clinic & Day Spa, the recommended day spa for ${area.name}`}
            driveLine={home ? `${REJOOVME.street}, ${REJOOVME.suburb}.` : `About ${mins} minutes from ${area.name} · ${REJOOVME.street}, ${REJOOVME.suburb}.`}
          />

          <section className="mx-auto max-w-site px-5 py-20 md:px-10 md:py-24">
            <div className="grid gap-10 md:grid-cols-12 md:gap-6">
              <div className="md:col-span-4">
                <h2 className="text-[clamp(30px,3.4vw,46px)] font-light leading-[1.08]">
                  Spa days from <em className="italic">{area.name}</em>
                </h2>
                {copy.vibe ? <p className="mt-5 font-display text-[20px] font-light italic leading-snug text-ink-mute">{copy.vibe}</p> : null}
              </div>
              <div className="space-y-5 text-ink-mute md:col-span-7 md:col-start-6 md:text-[18px]">
                {copy.intro.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </section>

          <section aria-labelledby="local-h" className="mx-auto max-w-site px-5 md:px-10">
            <h2 id="local-h" className="text-[clamp(30px,3.4vw,46px)] font-light leading-[1.08]">Make a day of it in {area.name}</h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {copy.localNotes.map((n, i) => (
                <li key={i} className="rounded-surface bg-surface p-6 shadow-card">
                  {n.title ? <h3 className="text-[22px] font-light leading-snug">{n.title}</h3> : null}
                  <p className={`${n.title ? 'mt-2 ' : ''}text-[15px] leading-relaxed text-ink-mute`}>{n.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="route-h" className="mx-auto max-w-site px-5 pt-20 md:px-10 md:pt-24">
            <div className="grid gap-6 rounded-surface bg-lagoon-wash p-8 md:grid-cols-12 md:p-12">
              <h2 id="route-h" className="text-[clamp(28px,3vw,40px)] font-light leading-[1.1] md:col-span-5">
                Getting from {area.name} to RejoovMe
              </h2>
              <div className="md:col-span-7">
                <p className="text-ink-mute md:text-[17px]">{copy.route}</p>
                <a href={directionsUrl(area.name)} target="_blank" rel="noopener" className="link mt-4 inline-block text-sm">
                  Open directions from {area.name} in Google Maps
                </a>
              </div>
            </div>
          </section>

          <SpaList
            id="other-spas"
            heading={`Other day spas near ${area.name}`}
            spas={spas}
            place={area.name}
          />

          <LocalFAQ heading={`Day spa ${area.name} questions`} faqs={copy.faqs} />

          <NearbyLinks
            heading={`More near ${area.name}`}
            sibling={{ href: `/couples-massage/${area.slug}`, label: `Couples massage in ${area.name}` }}
            hub={{ href: '/day-spa', label: 'Day spas in every Gold Coast suburb' }}
            links={nearestAreas(area, 6).map((a) => ({ href: `/day-spa/${a.slug}`, label: `Day spa ${a.name}` }))}
            wiki={{ url: area.wikiUrl, title: area.wikiTitle }}
          />
        </article>
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
