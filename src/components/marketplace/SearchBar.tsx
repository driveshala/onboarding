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
        className="rounded-2xl border border-[#DEE4EF] bg-white p-1.5 shadow-sm sm:p-2 lg:rounded-full"
      >
        <div className="grid grid-cols-1 items-center gap-1.5 lg:grid-cols-12 lg:gap-2">
          {/* Location input */}
          <div className="relative flex items-center gap-2.5 rounded-xl border border-[#EEF2F8] bg-[#FAFBFD] px-3 py-2 transition-colors hover:bg-[#F6F8FC] lg:col-span-5 lg:rounded-none lg:rounded-l-full lg:border-0 lg:border-r lg:border-[#DEE4EF] lg:bg-transparent lg:px-3.5 lg:py-2.5">
            <MapPin className="h-[18px] w-[18px] shrink-0 text-[#64748B]" />
            <div className="min-w-0 flex-1">
              <label
                htmlFor="hero-location-input"
                className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]"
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
                placeholder="City, area or PIN"
                className="w-full border-0 bg-transparent p-0 text-base font-medium text-[#102044] placeholder:text-[#8C9BB5] focus:outline-none focus:ring-0 sm:text-[13.5px]"
              />
            </div>
            <button
              type="button"
              onClick={handleUseGps}
              disabled={locating}
              className="inline-flex h-8 min-h-[32px] shrink-0 items-center gap-1 rounded-full border border-[#DEE4EF] bg-white px-2.5 text-[11px] font-semibold text-[#102044] transition-colors hover:border-[#244DED]/40 hover:bg-[#EAF0FF] hover:text-[#244DED] disabled:opacity-50 sm:min-h-[34px] sm:bg-[#F6F8FC] sm:px-3 sm:text-[11.5px]"
            >
              {locating ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <LocateFixed className="h-3.5 w-3.5" />
              )}
              <span>Near me</span>
            </button>

            {focused && cities.length > 0 && (
              <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-40 rounded-xl border border-[#DEE4EF] bg-white p-2 shadow-xl lg:right-auto lg:w-full lg:min-w-[320px] lg:max-w-md">
                <p className="px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Active Service Hubs
                </p>
                <div className="mt-1 max-h-[220px] space-y-0.5 overflow-y-auto">
                  {cities.slice(0, 6).map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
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
                      className="flex min-h-[40px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] text-[#102044] transition hover:bg-[#F6F8FC]"
                    >
                      <span className="flex items-center gap-2 font-medium">
                        <MapPin className="h-3.5 w-3.5 text-[#244DED]" />
                        {c.name}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#64748B] tabular-nums">
                        {c.count} {c.count === 1 ? 'school' : 'schools'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Course & Start Date Pair */}
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:contents">
            {/* Course dropdown */}
            <div className="flex items-center gap-2.5 rounded-xl border border-[#EEF2F8] bg-[#FAFBFD] px-3 py-2 transition-colors hover:bg-[#F6F8FC] lg:col-span-3 lg:rounded-none lg:border-0 lg:border-r lg:border-[#DEE4EF] lg:bg-transparent lg:px-3.5 lg:py-2.5">
              <Car className="h-[18px] w-[18px] shrink-0 text-[#64748B]" />
              <div className="min-w-0 flex-1">
                <label
                  htmlFor="hero-course-select"
                  className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]"
                >
                  Course Type
                </label>
                <select
                  id="hero-course-select"
                  value={course}
                  onChange={(e) => setCourse(e.target.value as HeroCourseFilter)}
                  className="w-full cursor-pointer border-0 bg-transparent p-0 text-base font-medium text-[#102044] focus:outline-none focus:ring-0 sm:text-[13.5px]"
                >
                  <option value="all">All Vehicles &amp; Courses</option>
                  <option value="car_manual">Car Manual + DL</option>
                  <option value="car_automatic">Car Automatic + DL</option>
                  <option value="bike">Bike / Two-Wheeler</option>
                </select>
              </div>
            </div>

            {/* Start date */}
            <div className="flex items-center gap-2.5 rounded-xl border border-[#EEF2F8] bg-[#FAFBFD] px-3 py-2 transition-colors hover:bg-[#F6F8FC] lg:col-span-2 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-3.5 lg:py-2.5">
              <Calendar className="h-[18px] w-[18px] shrink-0 text-[#64748B]" />
              <div className="min-w-0 flex-1">
                <label
                  htmlFor="hero-date-input"
                  className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]"
                >
                  Start Date
                </label>
                <input
                  id="hero-date-input"
                  type="date"
                  min={todayIso}
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full min-w-0 cursor-pointer appearance-none border-0 bg-transparent p-0 font-mono text-base font-medium text-[#102044] focus:outline-none focus:ring-0 sm:text-[12.5px]"
                />
              </div>
            </div>
          </div>

          {/* CTA button */}
          <div className="pt-0.5 lg:col-span-2 lg:pt-0">
            <button
              type="submit"
              className="flex h-11 min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#244DED] px-5 text-[14px] font-semibold text-white transition hover:bg-[#193AC4] active:bg-[#19329E] lg:h-[50px] lg:rounded-full lg:px-4 lg:text-[13.5px]"
            >
              <Search className="h-4 w-4 shrink-0" />
              <span>Search Schools</span>
            </button>
          </div>
        </div>
      </form>

      {gpsError && (
        <p className="mt-2 rounded-lg border border-[#B42318]/25 bg-[#FEF3F2] px-3 py-1.5 text-xs font-medium text-[#B42318]">
          {gpsError}
        </p>
      )}
    </div>
  );
}
