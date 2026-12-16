import test from 'node:test';
import assert from 'node:assert/strict';

import { haversineKm, formatDistanceKm, buildGoogleMapsDirectionsUrl } from './geo.ts';
import {
  packageEffectivePrice,
  filterAndSortSchools,
  buildCitySummaries,
  extractSchoolPhotos,
  extractListingConfig,
  extractGoogleMapsRating,
  hasGoogleRating,
  hasDriveShalaRating,
} from './catalog.ts';

test('geo helpers compute accurate Haversine distance and compact labels', () => {
  const km = haversineKm(13.3409, 74.7421, 12.8864, 74.8242);
  assert.ok(km > 48 && km < 55, `Expected ~51km, got ${km}`);
  assert.equal(formatDistanceKm(0.65), '650 m');
  assert.equal(formatDistanceKm(1.42), '1.4 km');
  assert.equal(formatDistanceKm(null), null);
  assert.match(buildGoogleMapsDirectionsUrl(12.8864, 74.8242), /12\.886400%2C74\.824200/);
});

test('packageEffectivePrice picks lower discount price safely', () => {
  assert.equal(packageEffectivePrice({ price: 5000, discount_price: 4500, discounted_price: null }), 4500);
  assert.equal(packageEffectivePrice({ price: 8000, discount_price: null, discounted_price: 7200 }), 7200);
  assert.equal(packageEffectivePrice({ price: 3000, discount_price: null, discounted_price: null }), 3000);
});

const SAMPLE_SCHOOLS = [
  {
    id: 'sarathi',
    name: 'Sarathi Motor',
    slug: 'sarathi-motor',
    address: 'MADHUVAN COMPLEX, OPP SMS COLLEGE, N H 66',
    city: 'BRAHMAVARA',
    state: 'Karnataka',
    pincode: '576213',
    latitude: 13.430257,
    longitude: 74.743467,
    googleRating: 4.9,
    googleReviewCount: 42,
    driveshalaRating: 4.8,
    driveshalaReviewCount: 6,
    is_featured: true,
    phone: '+918310811585',
    email: 'sarathi@example.com',
    cover_image_url: null,
    packages: [
      { id: 'p1', name: 'Car Manual - Basic', vehicle_type: 'car', transmission_type: 'manual', total_sessions: 10, session_duration_minutes: 60, price: 5000, discount_price: 4500, discounted_price: null, includes_pickup: false, includes_test_preparation: true, is_popular: false },
      { id: 'p2', name: 'Bike - Standard', vehicle_type: 'bike', transmission_type: 'manual', total_sessions: 8, session_duration_minutes: 45, price: 3000, discount_price: 2700, discounted_price: null, includes_pickup: false, includes_test_preparation: false, is_popular: false },
    ],
  },
  {
    id: 'ganesh',
    name: 'Sri Ganesh Motor Driving School',
    slug: 'sri-ganesh-motor',
    address: 'LMH Road, Udupi',
    city: 'Udupi',
    state: 'Karnataka',
    pincode: '576101',
    latitude: 13.3409,
    longitude: 74.7421,
    googleRating: 4.8,
    googleReviewCount: 31,
    driveshalaRating: null,
    driveshalaReviewCount: 0,
    is_featured: true,
    phone: '09481453355',
    email: 'ganesh@example.com',
    cover_image_url: null,
    packages: [
      { id: 'p3', name: 'Car Automatic - Premium', vehicle_type: 'car', transmission_type: 'automatic', total_sessions: 15, session_duration_minutes: 60, price: 8000, discount_price: 7200, discounted_price: null, includes_pickup: true, includes_test_preparation: true, is_popular: true },
    ],
  },
  {
    id: 'arun',
    name: 'ARUN MOTOR DRIVING SCHOOL',
    slug: 'arun-motor-driving-school',
    address: 'GOLA RESIDENCY, VALENCIA KANKANADY, MANGALORE 575002',
    city: 'MANGALORE',
    state: 'Karnataka',
    pincode: '575002',
    latitude: 12.8864,
    longitude: 74.8242,
    googleRating: null,
    googleReviewCount: 0,
    driveshalaRating: null,
    driveshalaReviewCount: 0,
    is_featured: false,
    phone: '+919743243031',
    email: 'arun@example.com',
    cover_image_url: null,
    packages: [],
  },
];

test('filterAndSortSchools filters by query/PIN/radius/package capability and handles 0-package schools safely', () => {
  const byPin = filterAndSortSchools(SAMPLE_SCHOOLS, { query: '575002' });
  assert.equal(byPin.length, 1);
  assert.equal(byPin[0].id, 'arun');
  assert.equal(byPin[0].startingPriceInr, null);

  const nearUdupi = filterAndSortSchools(SAMPLE_SCHOOLS, {
    originLat: 13.3409,
    originLng: 74.7421,
    radiusKm: 20,
    sortBy: 'nearest',
  });
  assert.deepEqual(
    nearUdupi.map((s) => s.id),
    ['ganesh', 'sarathi'],
  );

  const byPrice = filterAndSortSchools(SAMPLE_SCHOOLS, { sortBy: 'price_asc' });
  assert.deepEqual(
    byPrice.map((s) => s.id),
    ['sarathi', 'ganesh', 'arun'],
  );

  const autoPickup = filterAndSortSchools(SAMPLE_SCHOOLS, {
    transmission: 'automatic',
    pickupOnly: true,
  });
  assert.deepEqual(
    autoPickup.map((s) => s.id),
    ['ganesh'],
  );
});

test('buildCitySummaries aggregates case-insensitive city names cleanly', () => {
  const cities = buildCitySummaries([
    ...SAMPLE_SCHOOLS,
    { ...SAMPLE_SCHOOLS[2], id: 'arun-2', city: 'Mangalore' },
  ]);
  const mangalore = cities.find((c) => c.name === 'Mangalore');
  assert.ok(mangalore);
  assert.equal(mangalore.count, 2);
});

test('extractSchoolPhotos returns empty list when no images exist and deduplicates valid URLs', () => {
  assert.deepEqual(extractSchoolPhotos(null, {}), []);
  assert.deepEqual(extractSchoolPhotos('/photos/steering-open-road.jpg', null), []);
  assert.deepEqual(
    extractSchoolPhotos('https://cdn.example.com/a.jpg', {
      gallery_urls: ['https://cdn.example.com/a.jpg', 'https://cdn.example.com/b.png', 'invalid-url'],
    }),
    ['https://cdn.example.com/a.jpg', 'https://cdn.example.com/b.png'],
  );
});

test('separate Google Maps & DriveShala ratings stay isolated and reject incomplete records', () => {
  assert.deepEqual(extractGoogleMapsRating({}), {
    rating: null,
    reviewCount: 0,
    placeUrl: null,
    verifiedAt: null,
  });

  assert.deepEqual(
    extractGoogleMapsRating({
      google_maps: {
        rating: 4.74,
        review_count: 142,
        place_url: 'https://maps.google.com/?cid=12345',
      },
    }),
    {
      rating: 4.7,
      reviewCount: 142,
      placeUrl: 'https://maps.google.com/?cid=12345',
      verifiedAt: null,
    },
  );

  assert.equal(hasGoogleRating({ googleRating: 4.8, googleReviewCount: 0 }), false);
  assert.equal(hasGoogleRating({ googleRating: 4.8, googleReviewCount: 18 }), true);
  assert.equal(hasDriveShalaRating({ driveshalaRating: null, driveshalaReviewCount: 5 }), false);
  assert.equal(hasDriveShalaRating({ driveshalaRating: 4.9, driveshalaReviewCount: 5 }), true);
});

test('extractListingConfig preserves custom slots, payment modes, and pickup/trainer flags', () => {
  const cfg = extractListingConfig({
    listing_config: {
      description: 'Evening and morning LMV training batches.',
      slots: [
        { key: '10:00-12:00', label: '10 AM – 12 PM', enabled: true, capacity: 5 },
        { key: '07:00-09:00', label: '7 AM – 9 AM', enabled: false, capacity: 4 },
      ],
      payment_modes: {
        online_razorpay: false,
        pay_at_school: true,
      },
      features: {
        doorstep_pickup: true,
        female_trainer: true,
      },
    },
  });
  assert.equal(cfg.description, 'Evening and morning LMV training batches.');
  assert.equal(cfg.slots[0].key, '10:00-12:00');
  assert.equal(cfg.paymentModes.onlineRazorpay, false);
  assert.equal(cfg.paymentModes.payAtSchool, true);
  assert.equal(cfg.features.doorstepPickup, true);
  assert.equal(cfg.features.femaleTrainer, true);
});
