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
  const [mobileView, setMobileView] = useState<'list' | 'map'>(() =>
    searchParams.get('view') === 'map' ? 'map' : 'list',
  );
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
    if (mobileView === 'map') sp.set('view', 'map');
    setSearchParams(sp, { replace: true });
  }, [activeQuery, courseChip, initialDate, originCoords, radiusKm, pickupOnly, sortBy, mobileView, setSearchParams]);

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
      <section className="sticky top-16 z-30 border-b border-[#DEE4EF] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-3.5 py-2.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-3 lg:px-8 lg:py-3">
          {/* Row 1: Location Search Input */}
          <form onSubmit={(e) => void handleFindLocation(e)} className="relative flex w-full shrink-0 items-center lg:w-[300px] xl:w-[330px]">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#64748B]" />
            <input
              type="text"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="City, area or PIN"
              className="h-10.5 w-full rounded-xl border border-[#DEE4EF] bg-[#F6F8FC] pl-9 pr-[98px] text-base font-medium text-[#102044] placeholder:text-[#64748B] focus:border-[#244DED] focus:bg-white focus:outline-none lg:h-9.5 lg:rounded-lg lg:bg-white lg:text-[13px]"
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
                className="absolute right-[88px] flex h-7 w-7 items-center justify-center rounded-full text-[#8C9BB5] hover:bg-[#EEF2F8] hover:text-[#102044]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={handleNearMe}
              disabled={locatingGps}
              className="absolute right-1.5 inline-flex h-7.5 items-center gap-1 rounded-lg border border-[#DEE4EF] bg-white px-2.5 text-[11px] font-semibold text-[#102044] shadow-2xs transition hover:border-[#244DED]/40 hover:bg-[#EAF0FF] hover:text-[#244DED] lg:h-7 lg:px-2"
            >
              {locatingGps || geocodingSearch ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <LocateFixed className="h-3 w-3" />
              )}
              <span>Near me</span>
            </button>
          </form>

          {/* Row 2: Clean Scrollable Course Chips (Full width on mobile, no native scrollbar) */}
          <div className="flex min-w-0 flex-1 items-center justify-between gap-2.5">
            <div className="relative min-w-0 flex-1">
              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pr-4">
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
                      className={`h-8.5 shrink-0 whitespace-nowrap rounded-full px-3 text-[12px] transition sm:h-8 ${
                        active
                          ? 'border border-[#244DED]/35 bg-[#EAF0FF] font-semibold text-[#244DED]'
                          : 'border border-[#DEE4EF] bg-white font-medium text-[#52617A] hover:border-[#244DED]/40 hover:text-[#102044]'
                      }`}
                    >
                      {chip.label}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setPickupOnly((prev) => !prev)}
                  className={`h-8.5 shrink-0 whitespace-nowrap rounded-full px-3 text-[12px] transition sm:h-8 ${
                    pickupOnly
                      ? 'border border-[#244DED]/35 bg-[#EAF0FF] font-semibold text-[#244DED]'
                      : 'border border-[#DEE4EF] bg-white font-medium text-[#52617A] hover:border-[#244DED]/40 hover:text-[#102044]'
                  }`}
                >
                  Doorstep Pickup
                </button>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-gradient-to-l from-white to-transparent lg:hidden"
              />
            </div>

            {/* Desktop Radius + Sort Controls */}
            <div className="hidden shrink-0 items-center gap-2 lg:flex">
              {originCoords && (
                <select
                  aria-label="Search radius"
                  value={radiusKm}
                  onChange={(e) => setRadiusKm(Number(e.target.value))}
                  className="h-9 rounded-lg border border-[#C7D5FF] bg-[#EAF0FF] px-2.5 text-[12.5px] font-semibold text-[#244DED] focus:border-[#244DED] focus:outline-none"
                >
                  <option value={10}>Within 10 km</option>
                  <option value={25}>Within 25 km</option>
                  <option value={50}>Within 50 km</option>
                  <option value={0}>All distances</option>
                </select>
              )}

              <div className="flex items-center gap-1.5">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#64748B]" />
                <select
                  aria-label="Sort driving schools"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SchoolSortOption)}
                  className="h-9 rounded-lg border border-[#DEE4EF] bg-white px-2.5 text-[12.5px] font-medium text-[#102044] focus:border-[#244DED] focus:outline-none"
                >
                  {originCoords && <option value="nearest">Nearest first</option>}
                  <option value="recommended">Recommended</option>
                  <option value="price_asc">Lowest price first</option>
                  <option value="rating_desc">Highest rated</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Results Header + View Switcher + Sort Bar */}
      <div className="border-b border-[#DEE4EF] bg-white px-3.5 py-3 sm:px-6 lg:hidden">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-baseline gap-2">
            <h1 className="truncate text-[15.5px] font-extrabold tracking-tight text-[#102044]">
              {loading
                ? 'Loading schools...'
                : `${filteredSchools.length} verified ${
                    filteredSchools.length === 1 ? 'school' : 'schools'
                  }`}
            </h1>
            {(activeQuery || originCoords || courseChip !== 'all' || pickupOnly) && (
              <button
                type="button"
                onClick={clearFilters}
                className="shrink-0 text-[12px] font-semibold text-[#244DED] underline underline-offset-2"
              >
                Reset
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Results view mode"
            className="inline-flex shrink-0 items-center rounded-lg border border-[#DEE4EF] bg-[#F6F8FC] p-0.5"
          >
            <button
              type="button"
              onClick={() => setMobileView('list')}
              className={`inline-flex h-8 items-center gap-1 rounded-md px-2.5 text-[12px] font-semibold transition ${
                mobileView === 'list'
                  ? 'bg-white text-[#244DED] shadow-xs'
                  : 'text-[#52617A]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>List</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileView('map')}
              className={`inline-flex h-8 items-center gap-1 rounded-md px-2.5 text-[12px] font-semibold transition ${
                mobileView === 'map'
                  ? 'bg-white text-[#244DED] shadow-xs'
                  : 'text-[#52617A]'
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" />
              <span>Map</span>
            </button>
          </div>
        </div>

        <div className="mt-2.5 flex items-center gap-2">
          <div className="relative flex-1">
            <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
            <select
              aria-label="Sort driving schools"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SchoolSortOption)}
              className="h-9.5 w-full rounded-lg border border-[#DEE4EF] bg-[#F6F8FC] pl-8.5 pr-3 text-[13px] font-semibold text-[#102044] focus:border-[#244DED] focus:bg-white focus:outline-none"
            >
              {originCoords && <option value="nearest">Sort: Nearest first</option>}
              <option value="recommended">Sort: Recommended</option>
              <option value="price_asc">Sort: Lowest price</option>
              <option value="rating_desc">Sort: Highest rated</option>
            </select>
          </div>

          {originCoords && (
            <select
              aria-label="Search radius"
              value={radiusKm}
              onChange={(e) => setRadiusKm(Number(e.target.value))}
              className="h-9.5 shrink-0 rounded-lg border border-[#C7D5FF] bg-[#EAF0FF] px-2.5 text-[12.5px] font-semibold text-[#244DED] focus:border-[#244DED] focus:outline-none"
            >
              <option value={10}>Within 10 km</option>
              <option value={25}>Within 25 km</option>
              <option value={50}>Within 50 km</option>
              <option value={0}>All km</option>
            </select>
          )}
        </div>
      </div>

      {/* Split Results + Interactive Map */}
      <main className="mx-auto flex min-h-[calc(100vh-132px)] w-full max-w-7xl flex-col bg-[#FAFBFD] lg:flex-row">
        {/* Left List Column */}
        <div
          className={`w-full px-3.5 py-4 sm:px-6 lg:w-[58%] lg:px-8 lg:py-5 ${
            mobileView === 'map' ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="mb-4 hidden flex-wrap items-baseline justify-between gap-2 lg:flex">
            <h1 className="text-[17px] font-extrabold tracking-tight text-[#102044]">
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
                className="text-[12px] font-semibold text-[#244DED] underline underline-offset-2"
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
                  className="h-36 animate-pulse rounded-xl border border-[#DEE4EF] bg-white"
                />
              ))}
            </div>
          ) : filteredSchools.length === 0 ? (
            <div className="rounded-xl border border-[#DEE4EF] bg-white p-8 text-center">
              <p className="text-[15px] font-bold text-[#102044]">
                No schools match this combination within {radiusKm > 0 && originCoords ? `${radiusKm} km` : 'your query'}.
              </p>
              <p className="mt-1.5 text-[13px] text-[#64748B]">
                Try widening your search radius to 50 km or resetting active course filters.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {originCoords && radiusKm < 50 && (
                  <button
                    type="button"
                    onClick={() => setRadiusKm(50)}
                    className="rounded-lg bg-[#244DED] px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-[#193AC4]"
                  >
                    Expand to 50 km
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-lg border border-[#DEE4EF] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#102044]"
                >
                  Show all verified schools
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3 pb-24 lg:pb-6">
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
          className={`w-full border-t border-[#DEE4EF] lg:sticky lg:top-[128px] lg:block lg:h-[calc(100vh-128px)] lg:w-[42%] lg:border-l lg:border-t-0 ${
            mobileView === 'map'
              ? 'block h-[calc(100dvh-295px)] min-h-[380px] mb-[64px] lg:mb-0'
              : 'hidden'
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

      {/* Mobile Floating Map Shortcut Pill (shown while scrolling list; map mode uses clean top switcher so bottom card stays unobstructed) */}
      {mobileView === 'list' && filteredSchools.length > 0 && (
        <div className="fixed bottom-[76px] left-1/2 z-40 -translate-x-1/2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileView('map')}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#193AC4] bg-[#244DED] px-4.5 text-[12.5px] font-semibold text-white shadow-lg active:scale-95"
          >
            <MapIcon className="h-3.5 w-3.5 text-white" />
            <span>Map View</span>
          </button>
        </div>
      )}

      <Footer />
    </PageContainer>
  );
}
