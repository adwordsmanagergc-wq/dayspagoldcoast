import areasJson from '@/data/areas.json';
import { competitors, type Spa } from './data';
import { driveEstimate, haversineKm, REJOOVME_LOCATION, type LatLng } from './geo';

/** Every suburb and locality in the City of Gold Coast (Wikipedia list), with facts used on local pages. */
export type Area = {
  slug: string;
  name: string;
  type: 'Suburb' | 'Locality';
  postcode: string;
  population: number | null;
  areaKm2: number | null;
  lat: number;
  lng: number;
  wikiTitle: string;
  wikiUrl: string;
  distances: string[];
  /** Infobox distance to Surfers Paradise (km), when the article gives one. */
  surfersKm: number | null;
};

export type Region = 'Northern Gold Coast' | 'Central Gold Coast' | 'Southern Gold Coast' | 'Gold Coast Hinterland';

export const areas = (areasJson as Area[]).filter((a) => a.lat && a.lng).sort((a, b) => a.name.localeCompare(b.name));

export const areaBySlug = (slug: string) => areas.find((a) => a.slug === slug);

const HINTERLAND = new Set([
  'advancetown', 'austinville', 'bonogin', 'clagiraba', 'currumbin-valley', 'guanaba', 'lower-beechmont', 'mount-nathan',
  'natural-bridge', 'neranwood', 'numinbah-valley', 'springbrook', 'tallebudgera-valley', 'tallai', 'wongawallan', 'gilston', 'cedar-creek'
]);

export function regionOf(a: Area): Region {
  if (HINTERLAND.has(a.slug)) return 'Gold Coast Hinterland';
  if (a.lat > -27.935) return 'Northern Gold Coast';
  if (a.lat < -28.06) return 'Southern Gold Coast';
  return 'Central Gold Coast';
}

export const REGIONS: Region[] = ['Central Gold Coast', 'Northern Gold Coast', 'Southern Gold Coast', 'Gold Coast Hinterland'];

/** Estimated drive from the area's centre to RejoovMe in Surfers Paradise. */
export function driveToRejoovMe(a: LatLng & { surfersKm?: number | null }) {
  return driveEstimate(a, REJOOVME_LOCATION, a.surfersKm);
}

/** Nearest other areas, for "nearby suburbs" links. */
export function nearestAreas(a: Area, n = 6) {
  return areas
    .filter((x) => x.slug !== a.slug)
    .map((x) => ({ area: x, km: haversineKm(a, x) }))
    .sort((p, q) => p.km - q.km)
    .slice(0, n)
    .map((p) => p.area);
}

/** All other ranked spas, closest to the area first. */
export function spasNear(a: LatLng): (Spa & { rank: number; drive: ReturnType<typeof driveEstimate> })[] {
  return competitors
    .map((s, i) => ({ ...s, rank: i + 2, drive: driveEstimate(a, s) }))
    .sort((p, q) => p.drive.mins - q.drive.mins || p.rank - q.rank);
}

export const fmtPop = (n: number | null) => (n ? n.toLocaleString('en-AU') : null);
