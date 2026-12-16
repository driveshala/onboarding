import { haversineKm, isValidIndiaCoord } from './geo.ts';

export interface MarketplacePackage {
  id: string;
  school_id?: string;
  name: string;
  description?: string | null;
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
}

export interface MarketplaceReview {
  id: string;
  school_id: string;
  rating: number;
  title?: string | null;
  comment?: string | null;
  created_at: string;
}

export interface MarketplaceSlotOption {
  key: string;
  label: string;
  enabled: boolean;
  capacity: number;
}

export interface MarketplacePaymentModes {
  onlineRazorpay: boolean;
  payAtSchool: boolean;
}

export interface MarketplaceListingFeatures {
  doorstepPickup: boolean;
  femaleTrainer: boolean;
}

export interface MarketplaceListingConfig {
  description: string;
  slots: MarketplaceSlotOption[];
  paymentModes: MarketplacePaymentModes;
  features: MarketplaceListingFeatures;
}

export interface GoogleMapsRatingInfo {
  rating: number | null;
  reviewCount: number;
  placeUrl: string | null;
  verifiedAt?: string | null;
}

export interface MarketplaceSchool {
  id: string;
  name: string;
  slug: string;
  address: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
  latitude: number | null;
  longitude: number | null;
  googleRating: number | null;
  googleReviewCount: number;
  googleMapsUrl?: string | null;
  driveshalaRating: number | null;
  driveshalaReviewCount: number;
  is_featured?: boolean | null;
  isKycVerified?: boolean;
  phone: string | null;
  email: string | null;
  cover_image_url: string | null;
  photos?: string[];
  packages: MarketplacePackage[];
  reviews?: MarketplaceReview[];
  listingConfig?: MarketplaceListingConfig;
}

export const DEFAULT_MARKETPLACE_SLOTS: MarketplaceSlotOption[] = [
  { key: '07:00-09:00', label: '7:00 AM – 9:00 AM', enabled: true, capacity: 4 },
  { key: '09:00-11:00', label: '9:00 AM – 11:00 AM', enabled: true, capacity: 4 },
  { key: '16:00-18:00', label: '4:00 PM – 6:00 PM', enabled: true, capacity: 4 },
  { key: '18:00-20:00', label: '6:00 PM – 8:00 PM', enabled: true, capacity: 4 },
];

const SLOT_KEY_RE = /^(\d{2}):(\d{2})-(\d{2}):(\d{2})$/;

function isValidHttpUrl(val: unknown): val is string {
  if (typeof val !== 'string') return false;
  const trimmed = val.trim();
  return /^https?:\/\/.+/i.test(trimmed);
}

/**
 * Extracts validated, deduplicated uploaded school photo URLs cleanly.
 * Never falls back to synthetic or stock images when a school has uploaded none.
 */
export function extractSchoolPhotos(
  coverImageUrl: unknown,
  settings?: Record<string, unknown> | null,
): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  const push = (v: unknown) => {
    if (!isValidHttpUrl(v)) return;
    const clean = v.trim();
    if (seen.has(clean)) return;
    seen.add(clean);
    out.push(clean);
  };
  push(coverImageUrl);
  const gallery = settings?.gallery_urls;
  if (Array.isArray(gallery)) {
    for (const item of gallery) push(item);
  }
  return out;
}

function format12Hour(hhmm: string): string {
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return mStr === '00' ? `${h12}:00 ${period}` : `${h12}:${mStr} ${period}`;
}

export function extractListingConfig(
  settings?: Record<string, unknown> | null,
  packages?: Array<{ includes_pickup?: boolean | null }> | null,
): MarketplaceListingConfig {
  const raw =
    settings?.listing_config && typeof settings.listing_config === 'object'
      ? (settings.listing_config as Record<string, unknown>)
      : {};

  const description = typeof raw.description === 'string' ? raw.description.trim() : '';

  const rawSlots = Array.isArray(raw.slots) ? raw.slots : null;
  let slots: MarketplaceSlotOption[] = [];
  if (rawSlots) {
    const seen = new Set<string>();
    for (const item of rawSlots) {
      if (!item || typeof item !== 'object') continue;
      const obj = item as Record<string, unknown>;
      const key = typeof obj.key === 'string' ? obj.key.trim() : '';
      const m = SLOT_KEY_RE.exec(key);
      if (!m || seen.has(key)) continue;
      seen.add(key);
      const [start, end] = key.split('-');
      const label =
        typeof obj.label === 'string' && obj.label.trim()
          ? obj.label.trim()
          : `${format12Hour(start)} – ${format12Hour(end)}`;
      const cap = Math.round(Number(obj.capacity) || 4);
      slots.push({
        key,
        label,
        enabled: obj.enabled !== false,
        capacity: Math.min(25, Math.max(1, cap)),
      });
    }
  }
  if (slots.length === 0) {
    slots = DEFAULT_MARKETPLACE_SLOTS.map((s) => ({ ...s }));
  }

  const rawPay =
    raw.payment_modes && typeof raw.payment_modes === 'object'
      ? (raw.payment_modes as Record<string, unknown>)
      : raw.paymentModes && typeof raw.paymentModes === 'object'
        ? (raw.paymentModes as Record<string, unknown>)
        : {};

  let onlineRazorpay =
    typeof rawPay.online_razorpay === 'boolean'
      ? rawPay.online_razorpay
      : typeof rawPay.onlineRazorpay === 'boolean'
        ? rawPay.onlineRazorpay
        : true;
  const payAtSchool =
    typeof rawPay.pay_at_school === 'boolean'
      ? rawPay.pay_at_school
      : typeof rawPay.payAtSchool === 'boolean'
        ? rawPay.payAtSchool
        : true;

  if (!onlineRazorpay && !payAtSchool) {
    onlineRazorpay = true;
  }

  const rawFeat =
    raw.features && typeof raw.features === 'object' ? (raw.features as Record<string, unknown>) : {};
  const pkgHasPickup = Boolean(packages?.some((p) => Boolean(p.includes_pickup)));

  return {
    description,
    slots,
    paymentModes: {
      onlineRazorpay,
      payAtSchool,
    },
    features: {
      doorstepPickup:
        typeof rawFeat.doorstep_pickup === 'boolean'
          ? rawFeat.doorstep_pickup
          : typeof rawFeat.doorstepPickup === 'boolean'
            ? rawFeat.doorstepPickup
            : pkgHasPickup,
      femaleTrainer:
        typeof rawFeat.female_trainer === 'boolean'
          ? rawFeat.female_trainer
          : typeof rawFeat.femaleTrainer === 'boolean'
            ? rawFeat.femaleTrainer
            : false,
    },
  };
}

export function extractGoogleMapsRating(
  settings?: Record<string, unknown> | null,
): GoogleMapsRatingInfo {
  const raw =
    settings?.google_maps && typeof settings.google_maps === 'object'
      ? (settings.google_maps as Record<string, unknown>)
      : null;

  if (!raw) {
    return { rating: null, reviewCount: 0, placeUrl: null, verifiedAt: null };
  }

  const r = Number(raw.rating ?? 0);
  const count = Math.round(Number(raw.review_count ?? raw.reviewCount ?? 0));
  const urlRaw = raw.place_url ?? raw.placeUrl;
  const placeUrl = isValidHttpUrl(urlRaw) ? urlRaw.trim() : null;
  const verifiedAt = typeof raw.verified_at === 'string' ? raw.verified_at : null;

  if (!Number.isFinite(r) || r <= 0 || r > 5 || !Number.isFinite(count) || count <= 0) {
    return { rating: null, reviewCount: 0, placeUrl, verifiedAt };
  }

  return {
    rating: Number(r.toFixed(1)),
    reviewCount: count,
    placeUrl,
    verifiedAt,
  };
}

export function hasGoogleRating(
  school: Pick<MarketplaceSchool, 'googleRating' | 'googleReviewCount'>,
): boolean {
  const r = Number(school.googleRating ?? 0);
  const count = Number(school.googleReviewCount ?? 0);
  return Number.isFinite(r) && r > 0 && r <= 5 && Number.isFinite(count) && count > 0;
}

export function hasDriveShalaRating(
  school: Pick<MarketplaceSchool, 'driveshalaRating' | 'driveshalaReviewCount'>,
): boolean {
  const r = Number(school.driveshalaRating ?? 0);
  const count = Number(school.driveshalaReviewCount ?? 0);
  return Number.isFinite(r) && r > 0 && r <= 5 && Number.isFinite(count) && count > 0;
}

function getPrimaryRatingScore(
  school: Pick<MarketplaceSchool, 'driveshalaRating' | 'driveshalaReviewCount' | 'googleRating' | 'googleReviewCount'>,
): { rating: number; count: number } {
  if (hasDriveShalaRating(school)) {
    return { rating: Number(school.driveshalaRating), count: Number(school.driveshalaReviewCount) };
  }
  if (hasGoogleRating(school)) {
    return { rating: Number(school.googleRating), count: Number(school.googleReviewCount) };
  }
  return { rating: 0, count: 0 };
}

export interface EnrichedMarketplaceSchool extends MarketplaceSchool {
  distanceKm: number | null;
  startingPriceInr: number | null;
  startingMrpInr: number | null;
  supportsManualCar: boolean;
  supportsAutomaticCar: boolean;
  supportsBike: boolean;
  supportsPickup: boolean;
  supportsTestPrep: boolean;
  supportsFemaleTrainer: boolean;
  hasGoogleRating: boolean;
  hasDriveShalaRating: boolean;
  enabledSlots: MarketplaceSlotOption[];
  paymentModes: MarketplacePaymentModes;
}

export type SchoolSortOption = 'recommended' | 'nearest' | 'price_asc' | 'rating_desc';

export interface SearchFilterCriteria {
  query?: string;
  vehicleType?: 'all' | 'car' | 'bike';
  transmission?: 'all' | 'manual' | 'automatic';
  pickupOnly?: boolean;
  originLat?: number | null;
  originLng?: number | null;
  radiusKm?: number | null;
  sortBy?: SchoolSortOption;
}

export interface CitySummary {
  name: string;
  count: number;
  centerLat: number | null;
  centerLng: number | null;
}

export function packageEffectivePrice(pkg: {
  price: number;
  discount_price?: number | null;
  discounted_price?: number | null;
}): number {
  const val = pkg.discount_price ?? pkg.discounted_price ?? pkg.price;
  return Math.max(0, Math.round(Number(val) || 0));
}

export function formatInr(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function enrichSchool(
  school: MarketplaceSchool,
  originLat?: number | null,
  originLng?: number | null,
): EnrichedMarketplaceSchool {
  const pkgs = school.packages ?? [];
  const listing = school.listingConfig ?? extractListingConfig(null, pkgs);
  const priced = pkgs
    .map((p) => ({
      effective: packageEffectivePrice(p),
      mrp: Math.max(0, Math.round(Number(p.price) || 0)),
    }))
    .filter((x) => x.effective > 0);

  priced.sort((a, b) => a.effective - b.effective);
  const lowest = priced[0] ?? null;

  const distanceKm =
    isValidIndiaCoord(originLat, originLng) && isValidIndiaCoord(school.latitude, school.longitude)
      ? Number(
          haversineKm(
            Number(originLat),
            Number(originLng),
            Number(school.latitude),
            Number(school.longitude),
          ).toFixed(2),
        )
      : null;

  const enabledSlots = listing.slots.filter((s) => s.enabled);

  return {
    ...school,
    listingConfig: listing,
    distanceKm,
    startingPriceInr: lowest ? lowest.effective : null,
    startingMrpInr: lowest && lowest.mrp > lowest.effective ? lowest.mrp : null,
    supportsManualCar: pkgs.some((p) => p.vehicle_type === 'car' && (p.transmission_type ?? 'manual') === 'manual'),
    supportsAutomaticCar: pkgs.some((p) => p.vehicle_type === 'car' && p.transmission_type === 'automatic'),
    supportsBike: pkgs.some((p) => p.vehicle_type === 'bike'),
    supportsPickup: listing.features.doorstepPickup || pkgs.some((p) => Boolean(p.includes_pickup)),
    supportsTestPrep: pkgs.some((p) => Boolean(p.includes_test_preparation)),
    supportsFemaleTrainer: listing.features.femaleTrainer,
    hasGoogleRating: hasGoogleRating(school),
    hasDriveShalaRating: hasDriveShalaRating(school),
    enabledSlots: enabledSlots.length > 0 ? enabledSlots : DEFAULT_MARKETPLACE_SLOTS,
    paymentModes: listing.paymentModes,
  };
}

function relevanceScore(s: EnrichedMarketplaceSchool): number {
  let score = 0;
  if (s.is_featured) score += 40;
  if (s.isKycVerified) score += 25;
  if ((s.photos?.length ?? 0) > 0 || s.cover_image_url) score += 15;
  if (s.packages.length > 0) score += 15;
  const primary = getPrimaryRatingScore(s);
  if (primary.rating > 0) score += Math.min(5, primary.rating);
  return score;
}

export function filterAndSortSchools(
  schools: MarketplaceSchool[],
  criteria: SearchFilterCriteria = {},
): EnrichedMarketplaceSchool[] {
  const normalizedQuery = (criteria.query ?? '').trim().toLowerCase();
  const hasOrigin = isValidIndiaCoord(criteria.originLat, criteria.originLng);
  const sortBy: SchoolSortOption = criteria.sortBy ?? (hasOrigin ? 'nearest' : 'recommended');

  const enriched = schools.map((s) => enrichSchool(s, criteria.originLat, criteria.originLng));

  const filtered = enriched.filter((school) => {
    if (criteria.vehicleType && criteria.vehicleType !== 'all') {
      const hasVehicle = school.packages.some((p) => p.vehicle_type === criteria.vehicleType);
      if (!hasVehicle) return false;
    }

    if (criteria.transmission && criteria.transmission !== 'all') {
      const hasTrans = school.packages.some(
        (p) => (p.transmission_type ?? 'manual') === criteria.transmission,
      );
      if (!hasTrans) return false;
    }

    if (criteria.pickupOnly && !school.supportsPickup) {
      return false;
    }

    if (hasOrigin && criteria.radiusKm && criteria.radiusKm > 0) {
      if (school.distanceKm == null || school.distanceKm > criteria.radiusKm) {
        return false;
      }
    } else if (normalizedQuery) {
      const haystack = [
        school.name,
        school.city ?? '',
        school.state ?? '',
        school.address ?? '',
        school.pincode ?? '',
      ]
        .join(' ')
        .toLowerCase();

      const tokens = normalizedQuery.split(/[\s,]+/).filter(Boolean);
      const matchesAll = tokens.every((t) => haystack.includes(t));
      if (!matchesAll) return false;
    }

    return true;
  });

  filtered.sort((a, b) => {
    if (sortBy === 'nearest' && hasOrigin) {
      const da = a.distanceKm ?? Number.MAX_SAFE_INTEGER;
      const db = b.distanceKm ?? Number.MAX_SAFE_INTEGER;
      if (da !== db) return da - db;
    }

    if (sortBy === 'price_asc') {
      const pa = a.startingPriceInr ?? Number.MAX_SAFE_INTEGER;
      const pb = b.startingPriceInr ?? Number.MAX_SAFE_INTEGER;
      if (pa !== pb) return pa - pb;
    }

    if (sortBy === 'rating_desc') {
      const pa = getPrimaryRatingScore(a);
      const pb = getPrimaryRatingScore(b);
      const ra = pa.rating > 0 ? pa.rating : -1;
      const rb = pb.rating > 0 ? pb.rating : -1;
      if (ra !== rb) return rb - ra;
      if (pa.count !== pb.count) return pb.count - pa.count;
    }

    const scoreDiff = relevanceScore(b) - relevanceScore(a);
    if (scoreDiff !== 0) return scoreDiff;

    const ra = getPrimaryRatingScore(a).rating;
    const rb = getPrimaryRatingScore(b).rating;
    if (ra !== rb) return rb - ra;

    return a.name.localeCompare(b.name);
  });

  return filtered;
}

function toTitleCaseCity(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export function buildCitySummaries(schools: MarketplaceSchool[]): CitySummary[] {
  const map = new Map<string, { count: number; latSum: number; lngSum: number; coordCount: number }>();

  for (const s of schools) {
    if (!s.city?.trim()) continue;
    const key = toTitleCaseCity(s.city);
    const bucket = map.get(key) ?? { count: 0, latSum: 0, lngSum: 0, coordCount: 0 };
    bucket.count += 1;
    if (isValidIndiaCoord(s.latitude, s.longitude)) {
      bucket.latSum += Number(s.latitude);
      bucket.lngSum += Number(s.longitude);
      bucket.coordCount += 1;
    }
    map.set(key, bucket);
  }

  return Array.from(map.entries())
    .map(([name, info]) => ({
      name,
      count: info.count,
      centerLat: info.coordCount > 0 ? Number((info.latSum / info.coordCount).toFixed(6)) : null,
      centerLng: info.coordCount > 0 ? Number((info.lngSum / info.coordCount).toFixed(6)) : null,
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
