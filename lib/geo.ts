import { REJOOVME } from './site';

export type LatLng = { lat: number; lng: number };

const R = 6371;
const rad = (d: number) => (d * Math.PI) / 180;

/** Great-circle distance in km. */
export function haversineKm(a: LatLng, b: LatLng) {
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/**
 * Rough driving estimate from straight-line distance: a 1.3 road-winding
 * factor and an average speed that rises with distance (local streets for
 * short hops, the M1 or hinterland roads for long ones). Rounded to 5 min.
 * Always presented on the site as "about N min".
 */
export function driveEstimate(a: LatLng, b: LatLng, knownRoadKm?: number | null) {
  // Wikipedia's infobox distance to Surfers Paradise, where given, is closer
  // to the real road distance for winding hinterland routes; take the longer.
  const roadKm = Math.max(haversineKm(a, b) * 1.3, knownRoadKm ?? 0);
  const kmh = roadKm < 8 ? 32 : roadKm < 25 ? 48 : 62;
  const mins = Math.max(2, Math.round(((roadKm / kmh) * 60 + 3) / 5) * 5);
  return { km: Math.round(roadKm), kmExact: Math.round(roadKm * 10) / 10, mins: roadKm < 1.5 ? 2 : mins };
}

export const REJOOVME_LOCATION: LatLng = { lat: REJOOVME.geo.lat, lng: REJOOVME.geo.lng };

export function directionsUrl(fromName: string, toQuery = 'RejoovMe Skin Clinic Day Spa Surfers Paradise QLD') {
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`${fromName} QLD`)}&destination=${encodeURIComponent(toQuery)}`;
}
