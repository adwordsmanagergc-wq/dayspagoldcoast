import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE, REJOOVME, LOCAL_PAGES } from '@/lib/site';
import { areaBySlug, driveToRejoovMe, REGIONS } from '@/lib/areas';
import { directoryEntries } from '@/lib/directory';
import { daySpaCopy } from '@/lib/localContent';
import { breadcrumbSchema, faqSchema, rejoovmeLocalBusinessSchema } from '@/lib/schema';
import { JsonLd } from '@/components/JsonLd';
import { Header } from '@/components/Header';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Footer } from '@/components/Footer';
import { MobileStickyCTA } from '@/components/MobileStickyCTA';
import { RejoovFeature } from '@/components/local/RejoovFeature';
import { LocalFAQ } from '@/components/local/LocalFAQ';
import { SuburbDirectory } from '@/components/local/SuburbDirectory';

const PATH = '/day-spa-near-me-gold-coast';
const TITLE = 'Day Spa Near Me Gold Coast: Find the Closest Great Spa';
const DESCRIPTION =
  'Find a day spa near you on the Gold Coast. Use your location or pick your suburb for drive times to RejoovMe, the #1 spa, and every other spa nearby.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { type: 'website', url: PATH, title: TITLE, description: DESCRIPTION, images: [{ url: '/og/day-spa-near-me-gold-coast.jpg', width: 1200, height: 630 }] }
};

// Major centres people search from, for the at-a-glance table.
const CENTRES = ['southport', 'robina', 'helensvale', 'coomera', 'nerang', 'burleigh-heads', 'varsity-lakes', 'palm-beach', 'coolangatta', 'ormeau'];

const faqs = [
  {
    q: 'What is the closest good day spa to me on the Gold Coast?',
    a: 'For most of the Gold Coast, the closest top-ranked day spa is RejoovMe Skin Clinic & Day Spa in central Surfers Paradise. Use the location button or find your suburb above to see your drive time and every other spa in our ranking, nearest to you first.'
  },
  {
    q: 'Does the “use my location” button store where I am?',
    a: 'No. Your browser shares your position with this page only to sort the suburb list, and it is never sent to us or saved. You can also just type your suburb or postcode.'
  },
  {
    q: 'Is there a day spa open near me on Sunday?',
    a: 'Opening days and hours vary by venue and season, so check the spa’s own website or call before you go. For RejoovMe, call +61 7 5538 1888 or book through its website.'
  },
  {
    q: 'Which day spa near me has parking?',
    a: 'Parking is the hidden cost of central Gold Coast spas. RejoovMe includes free unlimited basement parking for every guest, which is rare in Surfers Paradise, where street parking is metered.'
  }
];

export default function NearMePage() {
  const entries = directoryEntries('day-spa');
  const centres = CENTRES.map((s) => areaBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a) && entries.some((e) => e.slug === a!.slug))
    .map((a) => ({ a, mins: daySpaCopy(a.slug)?.driveMins ?? driveToRejoovMe(a).mins }))
    .sort((p, q) => p.mins - q.mins);
  const crumbs = [
    { name: 'Day Spa Gold Coast', href: '/day-spa-gold-coast' },
    { name: 'Day Spa Near Me', href: PATH }
  ];

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: TITLE,
          url: `${SITE.url}${PATH}`,
          description: DESCRIPTION,
          dateModified: LOCAL_PAGES.publishedISO,
          isPartOf: { '@id': `${SITE.url}/#website` },
          about: { '@type': 'City', name: 'Gold Coast', sameAs: 'https://en.wikipedia.org/wiki/Gold_Coast,_Queensland' },
          mainEntity: { '@type': 'HealthAndBeautyBusiness', name: REJOOVME.name, url: REJOOVME.url }
        }}
      />
      <JsonLd data={rejoovmeLocalBusinessSchema} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, url: `${SITE.url}${c.href}` })))} />
      <Header />
      <main id="main">
        <Breadcrumbs items={crumbs} />
        <section className="mx-auto max-w-site px-5 pb-12 pt-8 md:px-10 md:pt-10">
          <p className="label">Near me · {entries.length} suburbs covered</p>
          <h1 className="mt-4 max-w-4xl text-[clamp(44px,6.4vw,92px)] font-light leading-[0.98] tracking-[-0.03em]">
            Day spa near me, <em className="italic text-lagoon">Gold Coast</em>
          </h1>
          <p className="mt-7 max-w-[44rem] font-display text-[clamp(20px,2vw,26px)] font-light leading-[1.4]">
            Wherever you are on the Gold Coast, the nearest top-ranked day spa is usually {REJOOVME.name}, next door to Mantra Wings in Surfers Paradise. Share your location or search your suburb to see how far it is.
          </p>
        </section>

        <section className="mx-auto max-w-site px-5 pb-20 md:px-10">
          <div className="rounded-surface bg-surface p-6 shadow-card md:p-10">
            <h2 className="text-[clamp(26px,2.8vw,38px)] font-light">Find spas near you</h2>
            <div className="mt-6">
              <SuburbDirectory entries={entries} basePath="/day-spa" linkPrefix="Day spa" regions={REGIONS} locate />
            </div>
          </div>
        </section>

        <RejoovFeature
          heading="The #1 day spa, wherever you start"
          pitch="RejoovMe is central enough to reach from almost anywhere on the coast, and free basement parking means the drive is the only cost of getting there. Inside: magnesium spa, steam room, four single rooms, two double rooms and a full skin clinic."
          points={['Central Surfers Paradise', 'Free unlimited basement parking', 'Magnesium spa and steam', 'Facials, peels, massage']}
          image="/rejoovmeimage2.jpg"
          alt="Reception at RejoovMe, the closest top-ranked day spa for most of the Gold Coast"
          driveLine={`${REJOOVME.street}, ${REJOOVME.suburb} ${REJOOVME.state} ${REJOOVME.postcode}.`}
        />

        <section className="mx-auto max-w-site px-5 py-20 md:px-10 md:py-24">
          <h2 className="text-[clamp(32px,4vw,56px)] font-light leading-[1.05]">How far is RejoovMe from you?</h2>
          <p className="mt-4 max-w-[60ch] text-ink-mute">Estimated drive times from the centre of the Gold Coast’s biggest suburbs. Tap a suburb for its full local guide.</p>
          <table className="mt-8 w-full max-w-3xl text-left">
            <caption className="sr-only">Drive time to RejoovMe from major Gold Coast suburbs</caption>
            <thead className="text-sm text-ink-mute">
              <tr><th scope="col" className="py-3 font-normal">From</th><th scope="col" className="py-3 font-normal">Postcode</th><th scope="col" className="py-3 text-right font-normal">Drive to RejoovMe</th></tr>
            </thead>
            <tbody className="divide-y divide-hairline border-y border-hairline">
              {centres.map(({ a, mins }) => (
                <tr key={a.slug}>
                  <th scope="row" className="py-3 font-normal"><Link href={`/day-spa/${a.slug}`} className="link">{a.name}</Link></th>
                  <td className="py-3 text-ink-mute">{a.postcode}</td>
                  <td className="py-3 text-right">About {mins} min</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-6 text-sm text-ink-mute">
            Planning for two? See <Link href="/couples-massage-gold-coast" className="link">couples massage near you</Link>. Want the full comparison? Read the{' '}
            <Link href="/day-spa-gold-coast" className="link">best day spa Gold Coast ranking</Link>.
          </p>
        </section>

        <LocalFAQ heading="Day spa near me questions" faqs={faqs} />
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
