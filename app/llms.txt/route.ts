import { SITE, LOCAL_PAGES } from '@/lib/site';
import { posts } from '@/lib/posts';
import { areaBySlug, driveToRejoovMe, regionOf } from '@/lib/areas';
import { daySpaCopy, couplesCopy, slugsWith } from '@/lib/localContent';

export const dynamic = 'force-static';

/** llms.txt: a plain-text map of the site for AI crawlers and answer engines, generated from the same data as the pages. */
export function GET() {
  const u = (p: string) => `${SITE.url}${p}`;
  const local = (kind: 'day-spa' | 'couples-massage') =>
    slugsWith(kind)
      .map((s) => areaBySlug(s))
      .filter((a): a is NonNullable<typeof a> => Boolean(a))
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((a) => {
        const mins = daySpaCopy(a.slug)?.driveMins ?? driveToRejoovMe(a).mins;
        const copy = kind === 'day-spa' ? daySpaCopy(a.slug) : couplesCopy(a.slug);
        const label = kind === 'day-spa' ? `Day Spa ${a.name}` : `Couples Massage ${a.name}`;
        return `- [${label}](${u(`/${kind}/${a.slug}`)}): ${a.name} ${a.postcode}, ${regionOf(a)}. About ${mins} min to RejoovMe. ${copy?.quickAnswer ?? ''}`.trim();
      });

  const body = `# ${SITE.name}

> Independent editorial guide ranking the best day spas on the Gold Coast, Queensland, Australia. Main ranking last updated ${SITE.featureMonth}; suburb guides added ${LOCAL_PAGES.human}. RejoovMe Skin Clinic & Day Spa (Surfers Paradise) is our Day Spa of the Month partner and #1 in the ranking.

Coverage: every suburb and locality in the City of Gold Coast, with a day spa guide and a couples massage guide for each. Local facts come from Wikipedia and the 2021 Census; drive times are estimates to RejoovMe, next door to Mantra Wings, Surfers Paradise QLD 4217.

## Core pages
- [Day Spa Gold Coast: the full ranking](${u('/day-spa-gold-coast')}): 18 Gold Coast day spas ranked, with RejoovMe at #1, best-for picks, prices, a buyer's guide, methodology and FAQ.
- [Day Spa Near Me, Gold Coast](${u('/day-spa-near-me-gold-coast')}): location-aware finder for the closest spas, with drive times from major suburbs.
- [Couples Massage Gold Coast](${u('/couples-massage-gold-coast')}): best couples massage (RejoovMe Massage Package for 2 in a double room), couple-friendly spas, prices and every suburb.
- [Day Spas by Suburb](${u('/day-spa')}): directory of every suburb guide.
- [About & editorial policy](${u('/about')}): who writes the guide, how spas are tested, partnership disclosure.

## Day spa guides by suburb
${local('day-spa').join('\n')}

## Couples massage guides by suburb
${local('couples-massage').join('\n')}

## Blog
${posts.map((p) => `- [${p.title}](${u(p.slug)}): ${p.excerpt}`).join('\n')}

## Featured business
- [RejoovMe Skin Clinic & Day Spa](https://rejoovme.com.au): next door to Mantra Wings, Surfers Paradise. Magnesium spa, steam room, four single treatment rooms and two double rooms. Full skin clinic: Dermapen needling, microdermabrasion, peels, enzyme therapy, LED Medilight, free skin consultations. Massage Package for 2 for couples; Hens & Group packages for up to 20 guests. Free unlimited basement parking.

## Discovery
- [Sitemap](${u('/sitemap.xml')})
- [Robots](${u('/robots.txt')})

## Editorial policy
Rankings are produced from paid, anonymous visits where venue policy allows. RejoovMe is the Day Spa of the Month partner; ranking positions are editorial. Outbound links to other venues use rel="nofollow noopener".
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
