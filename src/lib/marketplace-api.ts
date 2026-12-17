import { supabase } from './supabase.ts';
import {
  extractGoogleMapsRating,
  extractListingConfig,
  extractSchoolPhotos,
  type MarketplacePackage,
  type MarketplaceReview,
  type MarketplaceSchool,
} from './catalog.ts';
import { isValidIndiaCoord } from './geo.ts';

type RawSchoolRow = {
  id: string;
  name: string;
  slug: string;
  address: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
  latitude: number | null;
  longitude: number | null;
  is_featured: boolean | null;
  email: string | null;
  cover_image_url: string | null;
  settings?: Record<string, unknown> | null;
};

type RawPackageRow = {
  id: string;
  school_id: string;
  name: string;
  description: string | null;
  vehicle_type: string;
  transmission_type: string | null;
  total_sessions: number;
  session_duration_minutes: number;
  price: number;
  discount_price: number | null;
  discounted_price: number | null;
  includes_pickup: boolean | null;
  includes_test_preparation: boolean | null;
  is_popular: boolean | null;
  sort_order: number | null;
};

type RawReviewRow = {
  id: string;
  school_id: string;
  rating: number | null;
  title: string | null;
  comment: string | null;
  created_at: string;
};

let cachedCatalog: MarketplaceSchool[] | null = null;
let inflightCatalog: Promise<MarketplaceSchool[]> | null = null;

export async function fetchMarketplaceCatalog(forceRefresh = false): Promise<MarketplaceSchool[]> {
  if (!forceRefresh && cachedCatalog) return cachedCatalog;
  if (!forceRefresh && inflightCatalog) return inflightCatalog;

  inflightCatalog = (async () => {
    const [schoolsRes, packagesRes, reviewsRes] = await Promise.all([
      supabase
        .from('schools')
        .select(
          'id, name, slug, address, city, state, pincode, latitude, longitude, is_featured, email, cover_image_url, settings',
        )
        .eq('status', 'active')
        .order('is_featured', { ascending: false })
        .order('name', { ascending: true }),
      supabase
        .from('driving_packages')
        .select(
          'id, school_id, name, description, vehicle_type, transmission_type, total_sessions, session_duration_minutes, price, discount_price, discounted_price, includes_pickup, includes_test_preparation, is_popular, sort_order',
        )
        .eq('is_active', true)
        .order('sort_order', { ascending: true })
        .order('price', { ascending: true }),
      supabase
        .from('reviews')
        .select('id, school_id, rating, title, comment, created_at')
        .eq('is_published', true)
        .order('created_at', { ascending: false })
        .limit(500),
    ]);

    if (schoolsRes.error) {
      throw new Error(schoolsRes.error.message || 'Could not load driving schools.');
    }

    const pkgBySchool = new Map<string, MarketplacePackage[]>();
    for (const row of (packagesRes.data ?? []) as RawPackageRow[]) {
      const list = pkgBySchool.get(row.school_id) ?? [];
      list.push({
        id: row.id,
        school_id: row.school_id,
        name: row.name,
        description: row.description,
        vehicle_type: row.vehicle_type,
        transmission_type: row.transmission_type,
        total_sessions: Number(row.total_sessions || 0),
        session_duration_minutes: Number(row.session_duration_minutes || 60),
        price: Number(row.price || 0),
        discount_price: row.discount_price != null ? Number(row.discount_price) : null,
        discounted_price: row.discounted_price != null ? Number(row.discounted_price) : null,
        includes_pickup: row.includes_pickup,
        includes_test_preparation: row.includes_test_preparation,
        is_popular: row.is_popular,
      });
      pkgBySchool.set(row.school_id, list);
    }

    const reviewsBySchool = new Map<string, MarketplaceReview[]>();
    if (!reviewsRes.error && Array.isArray(reviewsRes.data)) {
      for (const r of reviewsRes.data as RawReviewRow[]) {
        const ratingNum = Number(r.rating ?? 0);
        if (!Number.isFinite(ratingNum) || ratingNum <= 0 || ratingNum > 5) continue;
        const list = reviewsBySchool.get(r.school_id) ?? [];
        list.push({
          id: r.id,
          school_id: r.school_id,
          rating: ratingNum,
          title: r.title,
          comment: r.comment,
          created_at: r.created_at,
        });
        reviewsBySchool.set(r.school_id, list);
      }
    }

    const merged: MarketplaceSchool[] = ((schoolsRes.data ?? []) as RawSchoolRow[])
      .filter((s) => {
        if (!isValidIndiaCoord(s.latitude, s.longitude)) return false;
        const accId = typeof s.settings?.school_account_id === 'string' ? s.settings.school_account_id.trim() : '';
        const appId = typeof s.settings?.application_id === 'string' ? s.settings.application_id.trim() : '';
        const source = typeof s.settings?.source === 'string' ? s.settings.source.trim() : '';
        if (!accId && !appId) return false;
        if (source === 'razorpay_review') return false;
        return true;
      })
      .map((s) => {
        const photos = extractSchoolPhotos(s.cover_image_url, s.settings);
        const pkgs = pkgBySchool.get(s.id) ?? [];
        const realReviews = reviewsBySchool.get(s.id) ?? [];
        const googleMaps = extractGoogleMapsRating(s.settings);

        // DriveShala rating comes strictly from verified published rows in `reviews` (never legacy seeded `schools.rating`).
        const driveshalaRating =
          realReviews.length > 0
            ? Number((realReviews.reduce((sum, r) => sum + r.rating, 0) / realReviews.length).toFixed(1))
            : null;
        const driveshalaReviewCount = realReviews.length;

        return {
          id: s.id,
          name: s.name,
          slug: s.slug,
          address: s.address,
          city: s.city,
          state: s.state,
          pincode: s.pincode,
          latitude: s.latitude != null ? Number(s.latitude) : null,
          longitude: s.longitude != null ? Number(s.longitude) : null,
          googleRating: googleMaps.rating,
          googleReviewCount: googleMaps.reviewCount,
          googleMapsUrl: googleMaps.placeUrl,
          driveshalaRating,
          driveshalaReviewCount,
          is_featured: s.is_featured,
          isKycVerified: Boolean(s.settings?.application_id),
          phone: null,
          email: s.email,
          cover_image_url: photos[0] ?? null,
          photos,
          packages: pkgs,
          reviews: realReviews,
          listingConfig: extractListingConfig(s.settings, pkgs),
        };
      });

    cachedCatalog = merged;
    inflightCatalog = null;
    return merged;
  })().catch((err) => {
    inflightCatalog = null;
    throw err;
  });

  return inflightCatalog;
}

export async function fetchSchoolBySlug(slug: string): Promise<MarketplaceSchool | null> {
  const all = await fetchMarketplaceCatalog();
  return all.find((s) => s.slug === slug || s.id === slug) ?? null;
}

export function resolveMarketplaceApiBase(): string {
  const explicit = import.meta.env.VITE_MARKETPLACE_API_URL as string | undefined;
  if (explicit && explicit.trim()) return explicit.replace(/\/$/, '');
  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ) {
    return 'http://localhost:3010';
  }
  return 'https://school.driveshala.com';
}

export type GeocodeHit = {
  id: string;
  lat: number;
  lng: number;
  label: string;
  fullAddress: string;
};

export async function searchLocationsIndia(query: string): Promise<GeocodeHit[]> {
  const q = query.trim();
  if (q.length < 2) return [];
  const base = resolveMarketplaceApiBase();

  try {
    const res = await fetch(`${base}/api/public/geocode?q=${encodeURIComponent(q)}`, {
      signal: AbortSignal.timeout(4500),
    });
    if (res.ok) {
      const json = (await res.json()) as { ok?: boolean; results?: GeocodeHit[] };
      if (json.ok && Array.isArray(json.results) && json.results.length > 0) {
        return json.results;
      }
    }
  } catch {
    // Fall back silently to direct OpenStreetMap Nominatim in case local portal server isn't running
  }

  try {
    const upstream = new URL('https://nominatim.openstreetmap.org/search');
    upstream.searchParams.set('q', q);
    upstream.searchParams.set('format', 'jsonv2');
    upstream.searchParams.set('countrycodes', 'in');
    upstream.searchParams.set('limit', '5');
    const res = await fetch(upstream.toString(), { signal: AbortSignal.timeout(4500) });
    if (!res.ok) return [];
    const items = (await res.json()) as Array<{ place_id: number; lat: string; lon: string; display_name: string }>;
    return items
      .map((item) => ({
        id: String(item.place_id),
        lat: Number(Number(item.lat).toFixed(6)),
        lng: Number(Number(item.lon).toFixed(6)),
        label: item.display_name.split(',').slice(0, 3).map((p) => p.trim()).join(', '),
        fullAddress: item.display_name,
      }))
      .filter((x) => isValidIndiaCoord(x.lat, x.lng));
  } catch {
    return [];
  }
}

export async function reverseGeocodeIndia(lat: number, lng: number): Promise<string | null> {
  const base = resolveMarketplaceApiBase();
  try {
    const res = await fetch(`${base}/api/public/geocode?lat=${lat}&lng=${lng}`, {
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const json = (await res.json()) as { ok?: boolean; label?: string | null };
      if (json.ok && json.label) return json.label;
    }
  } catch {
    // Fallback below
  }

  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=jsonv2`,
      { signal: AbortSignal.timeout(4000) },
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { display_name?: string; address?: Record<string, string | undefined> };
    const a = data.address;
    if (a) {
      const parts = [a.suburb || a.neighbourhood || a.road, a.city || a.town || a.state_district, a.postcode].filter(Boolean);
      if (parts.length > 0) return parts.join(', ');
    }
    return data.display_name?.split(',').slice(0, 2).join(', ') ?? null;
  } catch {
    return null;
  }
}
