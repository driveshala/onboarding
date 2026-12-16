import { useState } from 'react';
import { Calendar, Car, Loader2, LocateFixed, MapPin, Search } from 'lucide-react';
import type { CitySummary } from '../../lib/catalog.ts';
import { reverseGeocodeIndia } from '../../lib/marketplace-api.ts';

export type HeroCourseFilter = 'all' | 'car_manual' | 'car_automatic' | 'bike';

export interface SearchSubmitParams {
  query: string;
  course: HeroCourseFilter;
  startDate: string;
  originLat?: number | null;
  originLng?: number | null;
}

function getTodayIso() {
  return new Date().toISOString().split('T')[0];
}

function getTomorrowIso() {
  return new Date(Date.now() + 86_400_000).toISOString().split('T')[0];
}

export function SearchBar({
  initialQuery = '',
  initialCourse = 'all',
  initialDate = '',
  cities = [],
  onSearch,
}: {
  initialQuery?: string;
  initialCourse?: HeroCourseFilter;
  initialDate?: string;
  cities?: CitySummary[];
  onSearch: (params: SearchSubmitParams) => void;
}) {
  const [todayIso] = useState(getTodayIso);
  const [query, setQuery] = useState(initialQuery);
  const [course, setCourse] = useState<HeroCourseFilter>(initialCourse);
  const [startDate, setStartDate] = useState(() => initialDate || getTomorrowIso());
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [focused, setFocused] = useState(false);

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      setGpsError('Browser GPS unavailable. Type your city or 6-digit PIN.');
      return;
    }
    setLocating(true);
    setGpsError(null);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(6));
        const lng = Number(pos.coords.longitude.toFixed(6));
        setCoords({ lat, lng });
        const area = await reverseGeocodeIndia(lat, lng);
        const label = area || `${lat.toFixed(3)}, ${lng.toFixed(3)}`;
        setQuery(label);
        setLocating(false);
        onSearch({
          query: label,
          course,
          startDate,
          originLat: lat,
          originLng: lng,
        });
      },
      () => {
        setLocating(false);
        setGpsError('Could not read GPS permission. Type your city or PIN above.');
      },
      { enableHighAccuracy: true, timeout: 9000 },
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFocused(false);
    onSearch({
      query: query.trim(),
      course,
      startDate,
      originLat: coords?.lat ?? null,
      originLng: coords?.lng ?? null,
    });
  };

  return (
    <div className="relative">
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-[#E4E6EB] bg-white p-2 shadow-sm lg:rounded-full"
      >
        <div className="grid grid-cols-1 items-center gap-2 lg:grid-cols-12">
          {/* Location input */}
          <div className="relative flex items-center gap-2.5 rounded-lg border-b border-[#E4E6EB] px-3.5 py-2.5 transition-colors hover:bg-[#FAFAFA] lg:col-span-5 lg:rounded-l-full lg:border-b-0 lg:border-r">
            <MapPin className="h-[18px] w-[18px] shrink-0 text-[#6B7280]" />
            <div className="min-w-0 flex-1">
              <label
                htmlFor="hero-location-input"
                className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6B7280]"
              >
                Location or PIN
              </label>
              <input
                id="hero-location-input"
                type="text"
                value={query}
                onFocus={() => setFocused(true)}
                onBlur={() => setTimeout(() => setFocused(false), 180)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCoords(null);
                  setGpsError(null);
                }}
                placeholder="City, area, or PIN (e.g. 575002)"
                className="w-full border-0 bg-transparent p-0 text-base font-medium text-[#0A0A0A] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-0 sm:text-[13.5px]"
              />
            </div>
            <button
              type="button"
              onClick={handleUseGps}
              disabled={locating}
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-full border border-[#E4E6EB] bg-[#FAFAFA] px-3 py-1.5 text-[11.5px] font-semibold text-[#0A0A0A] transition-colors hover:bg-[#F3F4F6] disabled:opacity-50"
            >
              {locating ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <LocateFixed className="h-3.5 w-3.5" />
              )}
              <span>Near me</span>
            </button>
          </div>

          {/* Course dropdown */}
          <div className="flex items-center gap-2.5 rounded-lg border-b border-[#E4E6EB] px-3.5 py-2.5 transition-colors hover:bg-[#FAFAFA] lg:col-span-3 lg:border-b-0 lg:border-r">
            <Car className="h-[18px] w-[18px] shrink-0 text-[#6B7280]" />
            <div className="min-w-0 flex-1">
              <label
                htmlFor="hero-course-select"
                className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6B7280]"
              >
                Course Type
              </label>
              <select
                id="hero-course-select"
                value={course}
                onChange={(e) => setCourse(e.target.value as HeroCourseFilter)}
                className="w-full cursor-pointer border-0 bg-transparent p-0 text-base font-medium text-[#0A0A0A] focus:outline-none focus:ring-0 sm:text-[13.5px]"
              >
                <option value="all">All Vehicles &amp; Courses</option>
                <option value="car_manual">Car Manual + DL</option>
                <option value="car_automatic">Car Automatic + DL</option>
                <option value="bike">Bike / Two-Wheeler</option>
              </select>
            </div>
          </div>

          {/* Start date */}
          <div className="flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 transition-colors hover:bg-[#FAFAFA] lg:col-span-2">
            <Calendar className="h-[18px] w-[18px] shrink-0 text-[#6B7280]" />
            <div className="min-w-0 flex-1">
              <label
                htmlFor="hero-date-input"
                className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6B7280]"
              >
                Start Date
              </label>
              <input
                id="hero-date-input"
                type="date"
                min={todayIso}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full cursor-pointer border-0 bg-transparent p-0 font-mono text-base font-medium text-[#0A0A0A] focus:outline-none focus:ring-0 sm:text-[12.5px]"
              />
            </div>
          </div>

          {/* CTA button */}
          <div className="lg:col-span-2">
            <button
              type="submit"
              className="flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0A0A0A] px-5 text-[14px] font-semibold text-[#FAFAFA] transition hover:bg-[#1C1C1C] active:scale-[0.99] lg:h-[50px] lg:rounded-full lg:px-4 lg:text-[13.5px]"
            >
              <Search className="h-4 w-4 shrink-0" />
              <span>Search</span>
            </button>
          </div>
        </div>
      </form>

      {focused && cities.length > 0 && (
        <div className="absolute left-0 top-full z-30 mt-2 w-full max-w-md rounded-xl border border-[#E4E6EB] bg-white p-2 shadow-lg">
          <p className="px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6B7280]">
            Active Service Hubs
          </p>
          <div className="mt-1 space-y-0.5">
            {cities.slice(0, 6).map((c) => (
              <button
                key={c.name}
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  setQuery(c.name);
                  setCoords(
                    c.centerLat != null && c.centerLng != null
                      ? { lat: c.centerLat, lng: c.centerLng }
                      : null,
                  );
                  setFocused(false);
                  onSearch({
                    query: c.name,
                    course,
                    startDate,
                    originLat: c.centerLat,
                    originLng: c.centerLng,
                  });
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] text-[#0A0A0A] transition hover:bg-[#FAFAFA]"
              >
                <span className="flex items-center gap-2 font-medium">
                  <MapPin className="h-3.5 w-3.5 text-[#6B7280]" />
                  {c.name}
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#6B7280] tabular-nums">
                  {c.count} schools
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {gpsError && (
        <p className="mt-2 rounded-lg border border-[#0A0A0A]/20 bg-[#FAFAFA] px-3 py-1.5 text-xs font-medium text-[#0A0A0A]">
          {gpsError}
        </p>
      )}
    </div>
  );
}
