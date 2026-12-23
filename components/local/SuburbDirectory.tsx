'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { MagnifyingGlass, Crosshair } from '@phosphor-icons/react';

export type DirEntry = {
  slug: string;
  name: string;
  postcode: string;
  region: string;
  mins: number;
  lat: number;
  lng: number;
};

const km = (a: { lat: number; lng: number }, b: { lat: number; lng: number }) => {
  const r = (d: number) => (d * Math.PI) / 180;
  const h = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lng - a.lng) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};

/**
 * Every suburb, grouped by region, with a text filter and an optional
 * "use my location" sort. All links are in the server HTML; filtering and
 * geolocation are progressive enhancement (the position never leaves the browser).
 */
export function SuburbDirectory({
  entries,
  basePath,
  linkPrefix,
  regions,
  locate = false
}: {
  entries: DirEntry[];
  basePath: string;
  linkPrefix: string;
  regions: string[];
  locate?: boolean;
}) {
  const [q, setQ] = useState('');
  const [here, setHere] = useState<{ lat: number; lng: number } | null>(null);
  const [status, setStatus] = useState<'idle' | 'busy' | 'denied' | 'far'>('idle');

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return entries.filter((e) => !t || e.name.toLowerCase().includes(t) || e.postcode.startsWith(t));
  }, [entries, q]);

  const nearest = useMemo(() => {
    if (!here) return [];
    return [...entries].map((e) => ({ e, d: km(here, e) })).sort((a, b) => a.d - b.d).slice(0, 6);
  }, [entries, here]);

  function useLocation() {
    if (!('geolocation' in navigator)) return setStatus('denied');
    setStatus('busy');
    navigator.geolocation.getCurrentPosition(
      (p) => {
        const pos = { lat: p.coords.latitude, lng: p.coords.longitude };
        const closest = Math.min(...entries.map((e) => km(pos, e)));
        setHere(pos);
        setStatus(closest > 40 ? 'far' : 'idle');
      },
      () => setStatus('denied'),
      { maximumAge: 600000, timeout: 10000 }
    );
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Search suburbs or postcodes</span>
          <MagnifyingGlass size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-mute" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search a suburb or postcode"
            className="h-12 w-full rounded-full bg-surface pl-11 pr-4 text-[15px] text-ink shadow-[inset_0_0_0_1px_var(--hairline)] placeholder:text-ink-mute focus:outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--lagoon)]"
          />
        </label>
        {locate && (
          <button type="button" onClick={useLocation} className="btn btn-primary" disabled={status === 'busy'}>
            <Crosshair size={18} aria-hidden />
            {status === 'busy' ? 'Finding you…' : 'Use my location'}
          </button>
        )}
      </div>

      <div aria-live="polite">
        {status === 'denied' && <p className="mt-4 text-sm text-ink-mute">Location is off or unavailable. Search your suburb instead.</p>}
        {status === 'far' && <p className="mt-4 text-sm text-ink-mute">You look to be outside the Gold Coast. These are the closest suburbs we cover.</p>}
        {nearest.length > 0 && (
          <div className="mt-6 rounded-surface bg-lagoon-wash p-6">
            <h3 className="text-[22px] font-light">Closest to you</h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {nearest.map(({ e, d }) => (
                <li key={e.slug}>
                  <Link prefetch={false} href={`${basePath}/${e.slug}`} className="flex min-h-[48px] items-center justify-between gap-3 rounded-xl bg-surface px-4 text-[15px] text-ink hover:text-lagoon">
                    <span>{linkPrefix} {e.name}</span>
                    <span className="text-xs text-ink-mute">{d.toFixed(1)} km</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {regions.map((r) => {
        const list = filtered.filter((e) => e.region === r);
        if (!list.length) return null;
        return (
          <section key={r} className="mt-12">
            <h3 className="label">{r}</h3>
            <ul className="mt-4 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((e) => (
                <li key={e.slug} className="border-b border-hairline">
                  <Link prefetch={false} href={`${basePath}/${e.slug}`} className="group flex min-h-[52px] items-center justify-between gap-3">
                    <span className="font-display text-[19px] font-light text-ink group-hover:text-lagoon">
                      {linkPrefix} {e.name}
                    </span>
                    <span className="whitespace-nowrap text-xs text-ink-mute">
                      {e.postcode} · {e.mins <= 2 ? 'home of #1' : `${e.mins} min`}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      {filtered.length === 0 && <p className="mt-10 text-ink-mute">No Gold Coast suburb matches “{q}”.</p>}
    </div>
  );
}
