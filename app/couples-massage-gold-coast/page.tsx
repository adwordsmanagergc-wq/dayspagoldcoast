import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { SITE, REJOOVME, LOCAL_PAGES } from '@/lib/site';
import { competitors } from '@/lib/data';
import { REGIONS } from '@/lib/areas';
import { directoryEntries } from '@/lib/directory';
import { breadcrumbSchema, faqSchema, itemListSchema, rejoovmeLocalBusinessSchema } from '@/lib/schema';
import { JsonLd } from '@/components/JsonLd';
import { Header } from '@/components/Header';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Footer } from '@/components/Footer';
import { MobileStickyCTA } from '@/components/MobileStickyCTA';
import { RejoovFeature } from '@/components/local/RejoovFeature';
import { LocalFAQ } from '@/components/local/LocalFAQ';
import { SuburbDirectory } from '@/components/local/SuburbDirectory';

const PATH = '/couples-massage-gold-coast';
const TITLE = 'Couples Massage Gold Coast: Best Spas for Two, by Suburb';
const DESCRIPTION =
  'Where to book a couples massage on the Gold Coast: RejoovMe’s Massage Package for 2 in a side-by-side double room, every couple-friendly spa, prices and your suburb.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { type: 'website', url: PATH, title: TITLE, description: DESCRIPTION, images: [{ url: '/og/couples-massage-gold-coast.jpg', width: 1200, height: 630 }] }
};

const faqs = [
  {
    q: 'Where is the best couples massage on the Gold Coast?',
    a: 'Our pick is the Massage Package for 2 at RejoovMe Skin Clinic & Day Spa in Surfers Paradise. You are treated together in one of two purpose-built double rooms, the magnesium spa and steam room are part of the visit, and parking in the basement is free.'
  },
  {
    q: 'How much is a couples massage on the Gold Coast?',
    a: 'Expect roughly $230 to $340 per couple for a 60-minute massage at most Gold Coast day spas. Longer packages that add facials, a body scrub or bathing cost more. Weekend, public holiday and December dates can be priced higher.'
  },
  {
    q: 'What is the difference between a couples massage and two massages?',
    a: 'A true couples massage is given side by side in one double room by two therapists at the same time. Some venues sell a “couples package” that is really two single rooms booked at once, so ask for a double room when you book.'
  },
  {
    q: 'Can we book a couples massage if one of us is pregnant?',
    a: 'Yes. RejoovMe offers mums-to-be massage, which can be paired with a standard massage for your partner in a double room. Tell the spa you are pregnant when booking, and skip the hot pools, sauna and steam unless your doctor has cleared them.'
  },
  {
    q: 'How far ahead should couples book?',
    a: 'Double rooms are limited, so book two to three weeks ahead for weekdays and four to six weeks for Saturdays. Valentine’s Day, anniversaries in December and school holidays fill earliest.'
  }
];

export default function CouplesHubPage() {
  const entries = directoryEntries('couples-massage');
  const couplesSpas = competitors.map((c, i) => ({ ...c, rank: i + 2 })).filter((c) => c.tags.includes('couples'));
  const crumbs = [
    { name: 'Day Spa Gold Coast', href: '/day-spa-gold-coast' },
    { name: 'Couples Massage Gold Coast', href: PATH }
  ];

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: TITLE,
          url: `${SITE.url}${PATH}`,
          description: DESCRIPTION,
          dateModified: LOCAL_PAGES.publishedISO,
          isPartOf: { '@id': `${SITE.url}/#website` },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: entries.length,
            itemListElement: entries.map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: `Couples Massage ${e.name}`, url: `${SITE.url}/couples-massage/${e.slug}` }))
          }
        }}
      />
      <JsonLd
        data={itemListSchema([
          { position: 1, name: `${REJOOVME.name}: Massage Package for 2`, url: REJOOVME.url, description: 'Side-by-side couples massage in a double room, Surfers Paradise.' },
          ...couplesSpas.map((s, i) => ({ position: i + 2, name: s.name, url: s.url, description: s.description }))
        ])}
      />
      <JsonLd data={rejoovmeLocalBusinessSchema} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, url: `${SITE.url}${c.href}` })))} />
      <Header />
      <main id="main">
        <Breadcrumbs items={crumbs} />
        <section className="mx-auto max-w-site px-5 pb-14 pt-8 md:px-10 md:pb-16 md:pt-10">
          <p className="label">Couples massage · Updated {LOCAL_PAGES.human}</p>
          <h1 className="mt-4 max-w-4xl text-[clamp(44px,6.4vw,92px)] font-light leading-[0.98] tracking-[-0.03em]">
            Couples massage <em className="italic text-lagoon">Gold Coast</em>
          </h1>
          <p className="mt-7 max-w-[44rem] font-display text-[clamp(20px,2vw,26px)] font-light leading-[1.4]">
            The best couples massage on the Gold Coast is the Massage Package for 2 at {REJOOVME.name} in Surfers Paradise: two therapists, one double room, with the magnesium spa and steam room before you start.
          </p>
        </section>

        <RejoovFeature
          heading="Massage Package for 2 at RejoovMe"
          pitch="RejoovMe built two double treatment rooms so couples are never split across separate suites. Start in the magnesium spa and steam room together, then lie side by side for a relaxation, Swedish or hot stone massage. Add an organic facial or body scrub to stretch it into a half day."
          points={['Purpose-built double rooms', 'Magnesium spa and steam first', 'Mums-to-be massage available', 'Free unlimited basement parking']}
          image="/rejoovmeimage3.jpg"
          alt="Couple-friendly magnesium spa at RejoovMe, Surfers Paradise"
          driveLine={`${REJOOVME.street}, ${REJOOVME.suburb}. Call ${REJOOVME.phone}.`}
        />

        <section className="mx-auto max-w-site px-5 py-20 md:px-10 md:py-24">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 className="text-[clamp(32px,4vw,56px)] font-light leading-[1.05] md:col-span-7">Other spas that suit couples</h2>
            <p className="text-ink-mute md:col-span-4 md:col-start-9">From our Gold Coast ranking. The number is each spa’s overall rank.</p>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-2">
            {couplesSpas.map((s) => (
              <li key={s.name} className="rounded-surface bg-surface p-6 shadow-card">
                <p className="font-display text-2xl font-light text-ink-mute">{s.rank}</p>
                <h3 className="mt-1 text-[22px] font-light">{s.name}</h3>
                <p className="text-sm text-ink-mute">{s.suburb} · {s.style}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-mute">{s.description}</p>
                <a href={s.url} rel="nofollow noopener" target="_blank" className="mt-3 inline-flex min-h-[44px] items-center gap-1 text-sm text-ink-mute hover:text-ink">
                  Website<span className="sr-only"> for {s.name}</span> <ArrowUpRight size={14} aria-hidden />
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-ink-mute">
            Every other spa is reviewed in the <Link href="/day-spa-gold-coast#rankings" className="link">best day spa Gold Coast ranking</Link>.
          </p>
        </section>

        <section className="bg-canvas-soft py-20 md:py-24">
          <div className="mx-auto max-w-site px-5 md:px-10">
            <h2 className="text-[clamp(32px,4vw,56px)] font-light leading-[1.05]">Couples massage in your suburb</h2>
            <p className="mt-4 max-w-[60ch] text-ink-mute">A page for every Gold Coast suburb, with the drive time to RejoovMe’s double rooms and a date-day plan built around local spots.</p>
            <div className="mt-8">
              <SuburbDirectory entries={entries} basePath="/couples-massage" linkPrefix="Couples massage" regions={REGIONS} />
            </div>
          </div>
        </section>

        <LocalFAQ heading="Couples massage questions" faqs={faqs} />
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
