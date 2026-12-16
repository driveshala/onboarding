import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { List, Loader2, LocateFixed, Map as MapIcon, Search, SlidersHorizontal, X } from 'lucide-react';
import SEOHead from '../components/ui/SEOHead.tsx';
import PageContainer from '../components/layout/PageContainer.tsx';
import Header from '../components/layout/Header.tsx';
import Footer from '../components/layout/Footer.tsx';
import { SchoolCard } from '../components/marketplace/SchoolCard.tsx';
import { SchoolsMap } from '../components/marketplace/SchoolsMap.tsx';
import {
  buildCitySummaries,
  filterAndSortSchools,
  type MarketplaceSchool,
  type SchoolSortOption,
} from '../lib/catalog.ts';
import {
  fetchMarketplaceCatalog,
  reverseGeocodeIndia,
  searchLocationsIndia,
} from '../lib/marketplace-api.ts';

type CourseChip = 'all' | 'car_manual' | 'car_automatic' | 'bike';

export default function SchoolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialQuery = searchParams.get('q') ?? '';
  const initialCourse = (searchParams.get('course') as CourseChip) || 'all';
  const initialDate = searchParams.get('date') ?? '';
  const initialLat = searchParams.get('lat') ? Number(searchParams.get('lat')) : null;
  const initialLng = searchParams.get('lng') ? Number(searchParams.get('lng')) : null;
  const initialRadius = searchParams.get('radius') ? Number(searchParams.get('radius')) : 25;
  const initialPickup = searchParams.get('pickup') === '1';
  const initialSort =
    (searchParams.get('sort') as SchoolSortOption) ||
    (initialLat != null ? 'nearest' : 'recommended');

  const [schools, setSchools] = useState<MarketplaceSchool[]>([]);
  const [loading, setLoading] = useState(true);

  const [queryInput, setQueryInput] = useState(initialQuery);
  const [activeQuery, setActiveQuery] = useState(initialQuery);
  const [originCoords, setOriginCoords] = useState<{ lat: number; lng: number } | null>(
    initialLat != null && initialLng != null ? { lat: initialLat, lng: initialLng } : null,
  );
  const [radiusKm, setRadiusKm] = useState<number>(initialRadius);
  const [courseChip, setCourseChip] = useState<CourseChip>(initialCourse);
  const [pickupOnly, setPickupOnly] = useState<boolean>(initialPickup);
  const [sortBy, setSortBy] = useState<SchoolSortOption>(initialSort);

  const [selectedSchoolId, setSelectedSchoolId] = useState<string | null>(null);
  const [mobileView, setMobileView] = useState<'list' | 'map'>('list');
  const [locatingGps, setLocatingGps] = useState(false);
  const [geocodingSearch, setGeocodingSearch] = useState(false);

  useEffect(() => {
    let active = true;
    fetchMarketplaceCatalog()
      .then((rows) => {
        if (active) setSchools(rows);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const cities = useMemo(() => buildCitySummaries(schools), [schools]);

  // Keep query params synchronized for shareable searches
  useEffect(() => {
    const sp = new URLSearchParams();
    if (activeQuery) sp.set('q', activeQuery);
    if (courseChip !== 'all') sp.set('course', courseChip);
    if (initialDate) sp.set('date', initialDate);
    if (originCoords) {
      sp.set('lat', String(originCoords.lat));
      sp.set('lng', String(originCoords.lng));
      sp.set('radius', String(radiusKm));
    }
    if (pickupOnly) sp.set('pickup', '1');
    if (sortBy) sp.set('sort', sortBy);
    setSearchParams(sp, { replace: true });
  }, [activeQuery, courseChip, initialDate, originCoords, radiusKm, pickupOnly, sortBy, setSearchParams]);

  const filteredSchools = useMemo(() => {
    const vehicleType =
      courseChip === 'bike'
        ? 'bike'
        : courseChip === 'car_manual' || courseChip === 'car_automatic'
          ? 'car'
          : 'all';
    const transmission =
      courseChip === 'car_manual'
        ? 'manual'
        : courseChip === 'car_automatic'
          ? 'automatic'
          : 'all';

    return filterAndSortSchools(schools, {
      query: activeQuery,
      vehicleType,
      transmission,
      pickupOnly,
      originLat: originCoords?.lat ?? null,
      originLng: originCoords?.lng ?? null,
      radiusKm: originCoords && radiusKm > 0 ? radiusKm : null,
      sortBy,
    });
  }, [schools, activeQuery, courseChip, pickupOnly, originCoords, radiusKm, sortBy]);

  const detailQueryString = useMemo(() => {
    const sp = new URLSearchParams();
    if (courseChip !== 'all') sp.set('course', courseChip);
    if (initialDate) sp.set('date', initialDate);
    return sp.toString();
  }, [courseChip, initialDate]);

  const handleFindLocation = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const q = queryInput.trim();
    setActiveQuery(q);
    if (!q) {
      setOriginCoords(null);
      return;
    }

    const cityMatch = cities.find((c) => c.name.toLowerCase() === q.toLowerCase());
    if (cityMatch?.centerLat != null && cityMatch?.centerLng != null) {
      setOriginCoords({ lat: cityMatch.centerLat, lng: cityMatch.centerLng });
      setSortBy('nearest');
      return;
    }

    // Check if query matches any school PIN or city directly; still attempt geocode for street precision
    setGeocodingSearch(true);
    const hits = await searchLocationsIndia(q);
    setGeocodingSearch(false);
    if (hits[0]) {
      setOriginCoords({ lat: hits[0].lat, lng: hits[0].lng });
      setSortBy('nearest');
    } else {
      setOriginCoords(null);
    }
  };

  const handleNearMe = () => {
    if (!navigator.geolocation) return;
    setLocatingGps(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(6));
        const lng = Number(pos.coords.longitude.toFixed(6));
        const label = (await reverseGeocodeIndia(lat, lng)) || `${lat.toFixed(3)}, ${lng.toFixed(3)}`;
        setQueryInput(label);
        setActiveQuery('');
        setOriginCoords({ lat, lng });
        setSortBy('nearest');
        setLocatingGps(false);
      },
      () => {
        setLocatingGps(false);
      },
      { enableHighAccuracy: true, timeout: 9000 },
    );
  };

  const clearFilters = () => {
    setQueryInput('');
    setActiveQuery('');
    setOriginCoords(null);
    setCourseChip('all');
    setPickupOnly(false);
    setRadiusKm(25);
    setSortBy('recommended');
  };

  return (
    <PageContainer>
      <SEOHead
        title="Search Driving Schools by City, PIN & Distance | DriveShala"
        description="Filter verified motor training schools by exact location, course type (Manual, Automatic, Bike), doorstep pickup, and compare transparent prices on an interactive map."
        canonical="https://driveshala.com/schools"
      />
      <Header />

      {/* Sticky Filter Toolbar */}
      <section className="sticky top-16 z-30 border-b border-[#E4E6EB] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
            <form onSubmit={(e) => void handleFindLocation(e)} className="relative flex w-full items-center sm:w-72">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#6B7280]" />
              <input
                type="text"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder="City, landmark, or PIN (e.g. 575002)"
                className="h-11 w-full rounded-lg border border-[#E4E6EB] bg-white pl-9 pr-24 font-mono text-base text-[#0A0A0A] placeholder:font-sans placeholder:text-[#9CA3AF] focus:border-[#0A0A0A] focus:outline-none sm:h-9.5 sm:text-[12.5px]"
              />
              {queryInput && (
                <button
                  type="button"
                  onClick={() => {
                    setQueryInput('');
                    setActiveQuery('');
                    setOriginCoords(null);
                  }}
                  aria-label="Clear location"
                  className="absolute right-[74px] text-[#9CA3AF] hover:text-[#0A0A0A]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={handleNearMe}
                disabled={locatingGps}
                className="absolute right-1.5 inline-flex h-8 items-center gap-1 rounded border border-[#E4E6EB] bg-[#FAFAFA] px-2.5 text-[11px] font-semibold text-[#0A0A0A] hover:bg-[#F3F4F6] sm:h-7 sm:px-2"
              >
                {locatingGps || geocodingSearch ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <LocateFixed className="h-3 w-3" />
                )}
                <span>Near me</span>
              </button>
            </form>

            {originCoords && (
              <select
                aria-label="Search radius"
                value={radiusKm}
                onChange={(e) => setRadiusKm(Number(e.target.value))}
                className="h-11 rounded-lg border border-[#E4E6EB] bg-white px-2.5 text-base font-medium text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none sm:h-9.5 sm:text-[12.5px]"
              >
                <option value={10}>Within 10 km</option>
                <option value={25}>Within 25 km</option>
                <option value={50}>Within 50 km</option>
                <option value={0}>All distances</option>
              </select>
            )}

            <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
              {[
                { key: 'all', label: 'All Courses' },
                { key: 'car_manual', label: 'Car Manual' },
                { key: 'car_automatic', label: 'Car Automatic' },
                { key: 'bike', label: 'Two-Wheeler' },
              ].map((chip) => {
                const active = courseChip === chip.key;
                return (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={() => setCourseChip(chip.key as CourseChip)}
                    className={`h-9 shrink-0 rounded-lg px-3 text-[12px] transition sm:h-8 ${
                      active
                        ? 'bg-[#0A0A0A] font-semibold text-white'
                        : 'border border-[#E4E6EB] bg-white font-medium text-[#4B5563] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setPickupOnly((prev) => !prev)}
                className={`h-9 shrink-0 rounded-lg px-3 text-[12px] transition sm:h-8 ${
                  pickupOnly
                    ? 'border border-[#0A0A0A] bg-[#0A0A0A] font-semibold text-[#FAFAFA]'
                    : 'border border-[#0A0A0A]/15 bg-white font-medium text-[#0A0A0A]/70 hover:border-[#0A0A0A]'
                }`}
              >
                Doorstep Pickup
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="hidden h-3.5 w-3.5 text-[#6B7280] sm:block" />
            <select
              aria-label="Sort driving schools"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SchoolSortOption)}
              className="h-10 rounded-lg border border-[#E4E6EB] bg-white px-2.5 text-base font-medium text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none sm:h-9 sm:text-[12.5px]"
            >
              {originCoords && <option value="nearest">Nearest first</option>}
              <option value="recommended">Recommended</option>
              <option value="price_asc">Lowest price first</option>
              <option value="rating_desc">Highest rated</option>
            </select>
          </div>
        </div>
      </section>

      {/* Split Results + Interactive Map */}
      <main className="mx-auto flex min-h-[calc(100vh-132px)] w-full max-w-7xl flex-col bg-[#FAFAFA] lg:flex-row">
        {/* Left List Column */}
        <div
          className={`w-full px-4 py-5 sm:px-6 lg:w-[58%] lg:px-8 ${
            mobileView === 'map' ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="text-[17px] font-extrabold tracking-tight text-[#0A0A0A]">
              {loading
                ? 'Loading verified schools...'
                : `${filteredSchools.length} verified driving ${
                    filteredSchools.length === 1 ? 'school' : 'schools'
                  } found`}
            </h1>
            {(activeQuery || originCoords || courseChip !== 'all' || pickupOnly) && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-[12px] font-semibold text-[#0A0A0A] underline underline-offset-2"
              >
                Reset filters
              </button>
            )}
          </div>

          {loading ? (
            <div className="space-y-3">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-36 animate-pulse rounded-xl border border-[#E4E6EB] bg-white"
                />
              ))}
            </div>
          ) : filteredSchools.length === 0 ? (
            <div className="rounded-xl border border-[#E4E6EB] bg-white p-8 text-center">
              <p className="text-[15px] font-bold text-[#0A0A0A]">
                No schools match this combination within {radiusKm > 0 && originCoords ? `${radiusKm} km` : 'your query'}.
              </p>
              <p className="mt-1.5 text-[13px] text-[#6B7280]">
                Try widening your search radius to 50 km or resetting active course filters.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {originCoords && radiusKm < 50 && (
                  <button
                    type="button"
                    onClick={() => setRadiusKm(50)}
                    className="rounded-lg bg-[#0A0A0A] px-4 py-2 text-[12.5px] font-semibold text-[#FAFAFA]"
                  >
                    Expand to 50 km
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-lg border border-[#E4E6EB] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#0A0A0A]"
                >
                  Show all verified schools
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3 pb-16 lg:pb-6">
              {filteredSchools.map((school) => (
                <SchoolCard
                  key={school.id}
                  school={school}
                  variant="list"
                  active={selectedSchoolId === school.id}
                  onSelect={() => setSelectedSchoolId(school.id)}
                  detailQuery={detailQueryString}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right Sticky Interactive Map */}
        <aside
          className={`w-full border-t border-[#E4E6EB] lg:sticky lg:top-[128px] lg:block lg:h-[calc(100vh-128px)] lg:w-[42%] lg:border-l lg:border-t-0 ${
            mobileView === 'map' ? 'block h-[calc(100dvh-190px)]' : 'hidden'
          }`}
        >
          <SchoolsMap
            schools={filteredSchools}
            selectedSchoolId={selectedSchoolId}
            onSelectSchool={(id) => setSelectedSchoolId(id)}
            originCoords={originCoords}
            detailQuery={detailQueryString}
          />
        </aside>
      </main>

      {/* Mobile View Switcher Floating Pill (List <-> Map, lifted above bottom nav) */}
      <div className="fixed bottom-[84px] left-1/2 z-40 -translate-x-1/2 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileView((v) => (v === 'list' ? 'map' : 'list'))}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-[#0A0A0A] bg-[#0A0A0A] px-5 text-[13px] font-semibold text-[#FAFAFA] shadow-lg active:scale-95"
        >
          {mobileView === 'list' ? (
            <>
              <MapIcon className="h-4 w-4 text-[#FAFAFA]" />
              <span>Map View</span>
            </>
          ) : (
            <>
              <List className="h-4 w-4 text-[#FAFAFA]" />
              <span>List View ({filteredSchools.length})</span>
            </>
          )}
        </button>
      </div>

      <Footer />
    </PageContainer>
  );
}
