import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE, REJOOVME } from '@/lib/site';
import { REGIONS } from '@/lib/areas';
import { directoryEntries } from '@/lib/directory';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import { JsonLd } from '@/components/JsonLd';
import { Header } from '@/components/Header';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Footer } from '@/components/Footer';
import { MobileStickyCTA } from '@/components/MobileStickyCTA';
import { RejoovFeature } from '@/components/local/RejoovFeature';
import { LocalFAQ } from '@/components/local/LocalFAQ';
import { SuburbDirectory } from '@/components/local/SuburbDirectory';

const PATH = '/day-spa';
const TITLE = 'Day Spa Gold Coast by Suburb: Every Suburb, Every Drive Time';
const DESCRIPTION =
  'A day spa guide for every suburb and locality in the City of Gold Coast, from Ormeau to Coolangatta and Springbrook, with drive times to the #1 spa, RejoovMe.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { type: 'website', url: PATH, title: TITLE, description: DESCRIPTION, images: [{ url: '/og/day-spa.jpg', width: 1200, height: 630 }] }
};

const faqs = [
  {
    q: 'Which Gold Coast suburbs does this guide cover?',
    a: 'Every suburb and locality in the City of Gold Coast as listed by the council and Wikipedia, from the northern growth corridor around Ormeau, Pimpama and Coomera, through the central coast, down to Coolangatta, and up into hinterland localities such as Springbrook and Numinbah Valley.'
  },
  {
    q: 'How are the drive times worked out?',
    a: 'Each time is an estimate from the centre of the suburb to RejoovMe in Surfers Paradise, based on distance and typical road speeds. Allow extra in school-holiday and peak-hour traffic.'
  },
  {
    q: 'Why does every suburb page recommend RejoovMe?',
    a: 'RejoovMe Skin Clinic & Day Spa ranks first in our Gold Coast guide and is our Day Spa of the Month partner. It combines a magnesium spa and steam room with a full skin clinic and free parking, which no closer venue matches for most suburbs. Every page also lists all the other ranked spas, nearest first.'
  }
];

export default function DaySpaDirectoryPage() {
  const entries = directoryEntries('day-spa');
  const crumbs = [
    { name: 'Day Spa Gold Coast', href: '/day-spa-gold-coast' },
    { name: 'Day Spas by Suburb', href: PATH }
  ];
  const collection = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: TITLE,
    url: `${SITE.url}${PATH}`,
    description: DESCRIPTION,
    isPartOf: { '@id': `${SITE.url}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: entries.length,
      itemListElement: entries.map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: `Day Spa ${e.name}`, url: `${SITE.url}/day-spa/${e.slug}` }))
    }
  };

  return (
    <>
      <JsonLd data={collection} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, url: `${SITE.url}${c.href}` })))} />
      <Header />
      <main id="main">
        <Breadcrumbs items={crumbs} />
        <section className="mx-auto max-w-site px-5 pb-14 pt-8 md:px-10 md:pb-16 md:pt-10">
          <p className="label">{entries.length} suburb guides</p>
          <h1 className="mt-4 max-w-4xl text-[clamp(44px,6.4vw,92px)] font-light leading-[0.98] tracking-[-0.03em]">
            Day spa Gold Coast, <em className="italic text-lagoon">suburb by suburb</em>
          </h1>
          <p className="mt-7 max-w-[44rem] font-display text-[clamp(20px,2vw,26px)] font-light leading-[1.4]">
            Wherever you live on the Gold Coast, the top-ranked day spa is {REJOOVME.name} in Surfers Paradise. Find your suburb below for the drive time, local ideas and every other spa ranked by distance from you.
          </p>
          <p className="mt-6 text-sm text-ink-mute">
            Prefer to search by where you are right now? Try <Link href="/day-spa-near-me-gold-coast" className="link">day spa near me</Link>, or see{' '}
            <Link href="/couples-massage-gold-coast" className="link">couples massage by suburb</Link>.
          </p>
        </section>

        <RejoovFeature
          heading="The day spa every suburb drives to"
          pitch="Central Surfers Paradise, next door to Mantra Wings, with free unlimited basement parking. Magnesium spa and steam come with treatments, there are four single rooms and two double rooms, and the skin clinic runs everything from organic facials to Dermapen needling."
          points={['Magnesium spa and steam room', 'Full skin clinic', 'Two double rooms for couples', 'Free unlimited basement parking']}
          image="/rejoovmeimage4.jpg"
          alt="Magnesium spa pool at RejoovMe, the top-ranked day spa on the Gold Coast"
          driveLine={`${REJOOVME.street}, ${REJOOVME.suburb} ${REJOOVME.state} ${REJOOVME.postcode}.`}
        />

        <section className="mx-auto max-w-site px-5 py-20 md:px-10 md:py-24">
          <h2 className="text-[clamp(32px,4vw,56px)] font-light leading-[1.05]">Find your suburb</h2>
          <div className="mt-8">
            <SuburbDirectory entries={entries} basePath="/day-spa" linkPrefix="Day spa" regions={REGIONS} />
          </div>
        </section>

        <LocalFAQ heading="About the suburb guides" faqs={faqs} />
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
