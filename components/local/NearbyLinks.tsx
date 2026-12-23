import Link from 'next/link';

/** Internal links: sibling page, nearby suburbs, hubs and the home guide. */
export function NearbyLinks({
  heading,
  links,
  sibling,
  hub,
  wiki
}: {
  heading: string;
  links: { href: string; label: string }[];
  sibling: { href: string; label: string };
  hub: { href: string; label: string };
  wiki: { url: string; title: string };
}) {
  return (
    <section aria-labelledby="nearby-h" className="bg-canvas-soft py-16 md:py-20">
      <div className="mx-auto grid max-w-site gap-10 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-4">
          <h2 id="nearby-h" className="text-[clamp(28px,3vw,40px)] font-light leading-[1.1]">{heading}</h2>
          <ul className="mt-6 space-y-3 text-[15px]">
            <li><Link href={sibling.href} className="link">{sibling.label}</Link></li>
            <li><Link href={hub.href} className="link">{hub.label}</Link></li>
            <li><Link href="/day-spa-gold-coast" className="link">Best day spa Gold Coast</Link></li>
          </ul>
        </div>
        <ul className="flex flex-wrap content-start gap-2 md:col-span-8">
          {links.map((l) => (
            <li key={l.href}>
              <Link prefetch={false} href={l.href} className="inline-flex min-h-[44px] items-center rounded-full bg-surface px-4 text-sm text-ink shadow-[inset_0_0_0_1px_var(--hairline)] transition-colors duration-150 hover:text-lagoon">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-xs text-ink-mute md:col-span-12">
          Source: <a href={wiki.url} target="_blank" rel="noopener" className="underline underline-offset-4">{wiki.title} (Wikipedia)</a>, 2021 Census.
        </p>
      </div>
    </section>
  );
}
