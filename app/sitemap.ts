import type { MetadataRoute } from 'next';
import { SITE, LOCAL_PAGES } from '@/lib/site';
import { posts } from '@/lib/posts';
import { areaBySlug } from '@/lib/areas';
import { slugsWith } from '@/lib/localContent';

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date(SITE.lastUpdatedISO);
  const local = new Date(LOCAL_PAGES.publishedISO);
  const url = (p: string) => `${SITE.url}${p}`;
  const pages = (kind: 'day-spa' | 'couples-massage', priority: number) =>
    slugsWith(kind)
      .filter((s) => areaBySlug(s))
      .sort()
      .map((s) => ({ url: url(`/${kind}/${s}`), lastModified: local, changeFrequency: 'monthly' as const, priority }));

  return [
    { url: url('/day-spa-gold-coast'), lastModified: updated, changeFrequency: 'weekly', priority: 1 },
    { url: url('/day-spa-near-me-gold-coast'), lastModified: local, changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/couples-massage-gold-coast'), lastModified: local, changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/day-spa'), lastModified: local, changeFrequency: 'monthly', priority: 0.8 },
    ...pages('day-spa', 0.7),
    ...pages('couples-massage', 0.6),
    { url: url('/blog'), lastModified: updated, changeFrequency: 'weekly', priority: 0.7 },
    ...posts.map((p) => ({
      url: url(p.slug),
      lastModified: new Date(p.dateModified ?? p.datePublished),
      changeFrequency: 'monthly' as const,
      priority: 0.6
    })),
    { url: url('/about'), lastModified: updated, changeFrequency: 'yearly', priority: 0.3 },
    { url: url('/contact'), lastModified: updated, changeFrequency: 'yearly', priority: 0.2 },
    { url: url('/privacy'), lastModified: updated, changeFrequency: 'yearly', priority: 0.1 }
  ];
}
