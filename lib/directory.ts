import { areas, driveToRejoovMe, regionOf } from './areas';
import { daySpaCopy, slugsWith } from './localContent';
import type { DirEntry } from '@/components/local/SuburbDirectory';

/** Directory rows for suburbs that have a published page of this kind. */
export function directoryEntries(kind: 'day-spa' | 'couples-massage'): DirEntry[] {
  const have = new Set(slugsWith(kind));
  return areas
    .filter((a) => have.has(a.slug))
    .map((a) => ({
      slug: a.slug,
      name: a.name,
      postcode: a.postcode,
      region: regionOf(a),
      mins: daySpaCopy(a.slug)?.driveMins ?? driveToRejoovMe(a).mins,
      lat: a.lat,
      lng: a.lng
    }));
}
