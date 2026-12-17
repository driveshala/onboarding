import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Map as MapIcon } from 'lucide-react';
import { SearchBar, type SearchSubmitParams } from './SearchBar.tsx';
import { SchoolCard } from './SchoolCard.tsx';
import type { CitySummary, EnrichedMarketplaceSchool } from '../../lib/catalog.ts';

export type ShowcaseCourseChip = 'all' | 'car_manual' | 'car_automatic' | 'bike';

const SMOOTH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HomeSearchShowcase({
  totalSchoolsCount,
  cities,
  selectedCity,
  onSelectCity,
  courseChip,
  onSelectCourseChip,
  pickupOnly,
  onTogglePickupOnly,
  visibleSchools,
  loading,
  mapExplorerHref,
  onSearch,
  onResetFilters,
}: {
  totalSchoolsCount: number;
  cities: CitySummary[];
  selectedCity: string;
  onSelectCity: (city: string) => void;
  courseChip: ShowcaseCourseChip;
  onSelectCourseChip: (chip: ShowcaseCourseChip) => void;
  pickupOnly: boolean;
  onTogglePickupOnly: () => void;
  visibleSchools: EnrichedMarketplaceSchool[];
  loading: boolean;
  mapExplorerHref: string;
  onSearch: (params: SearchSubmitParams) => void;
  onResetFilters: () => void;
}) {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div className="flex w-full flex-col bg-white text-left text-[#102044]">
      {/* Window Toolbar Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[#DEE4EF] bg-[#F6F8FC] px-3.5 py-2.5 sm:px-6 sm:py-3">
        <div className="flex min-w-0 items-center gap-2">
          <img
            src="/brand/Symbol-Primary.svg"
            alt="DriveShala"
            className="h-5 w-5 shrink-0 object-contain"
          />
          <span className="truncate font-mono text-[11.5px] font-bold tracking-tight text-[#102044]">
            DriveShala<span className="hidden sm:inline"> Search</span>
          </span>
          <span className="inline-flex shrink-0 rounded-full border border-[#C7D5FF] bg-[#EAF0FF] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#244DED] sm:px-2.5 sm:text-[10.5px]">
            {totalSchoolsCount} {totalSchoolsCount === 1 ? 'school' : 'schools'}
          </span>
        </div>

        <Link
          to={mapExplorerHref}
          className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-[#DEE4EF] bg-white px-2.5 font-mono text-[11px] font-semibold text-[#102044] transition hover:border-[#244DED] hover:text-[#244DED] sm:px-3"
        >
          <MapIcon className="h-3 w-3 shrink-0" />
          <span className="sm:hidden">Map</span>
          <span className="hidden sm:inline">Full Map Explorer</span>
          <ArrowRight className="h-3 w-3 shrink-0" />
        </Link>
      </div>

      {/* Interactive Search & Filters Body */}
      <div className="space-y-4 p-3.5 sm:p-6">
        <SearchBar cities={cities} onSearch={onSearch} />

        {/* City Hubs + Quick Course Filters */}
        <div className="flex flex-col gap-2.5 border-b border-[#DEE4EF] pb-4">
          {/* City Hubs */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5">
            <span className="mr-0.5 shrink-0 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#64748B]">
              Hubs:
            </span>
            <button
              type="button"
              onClick={() => onSelectCity('all')}
              className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition active:scale-95 sm:min-h-0 ${
                selectedCity === 'all'
                  ? 'bg-[#244DED] text-white'
                  : 'border border-[#DEE4EF] bg-[#F6F8FC] text-[#102044] hover:border-[#244DED]/50'
              }`}
            >
              <span>All Cities</span>
              <span className="font-mono text-[10.5px] opacity-75 tabular-nums">
                {totalSchoolsCount}
              </span>
            </button>
            {cities.slice(0, 6).map((city) => {
              const active = selectedCity.toLowerCase() === city.name.toLowerCase();
              return (
                <button
                  key={city.name}
                  type="button"
                  onClick={() => onSelectCity(city.name)}
                  className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition active:scale-95 sm:min-h-0 ${
                    active
                      ? 'bg-[#244DED] text-white'
                      : 'border border-[#DEE4EF] bg-[#F6F8FC] text-[#102044] hover:border-[#244DED]/50'
                  }`}
                >
                  <span>{city.name}</span>
                  <span className="font-mono text-[10.5px] opacity-75 tabular-nums">
                    {city.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Course Category & Pickup Chips */}
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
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
                  onClick={() => onSelectCourseChip(chip.key as ShowcaseCourseChip)}
                  className={`inline-flex h-9 shrink-0 items-center rounded-full px-3.5 text-[12px] transition active:scale-95 sm:h-8 sm:px-3 sm:text-[11.5px] ${
                    active
                      ? 'border border-[#C7D5FF] bg-[#EAF0FF] font-semibold text-[#244DED]'
                      : 'border border-[#DEE4EF] bg-white font-medium text-[#52617A] hover:border-[#244DED]/40 hover:text-[#102044]'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={onTogglePickupOnly}
              className={`inline-flex h-9 shrink-0 items-center rounded-full px-3.5 text-[12px] transition active:scale-95 sm:h-8 sm:px-3 sm:text-[11.5px] ${
                pickupOnly
                  ? 'border border-[#C7D5FF] bg-[#EAF0FF] font-semibold text-[#244DED]'
                  : 'border border-[#DEE4EF] bg-white font-medium text-[#52617A] hover:border-[#244DED]/40 hover:text-[#102044]'
              }`}
            >
              Doorstep Pickup
            </button>
          </div>
        </div>

        {/* Live Filtered Schools Grid */}
        {loading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="h-56 animate-pulse rounded-xl border border-[#DEE4EF] bg-[#F6F8FC]"
              />
            ))}
          </div>
        ) : visibleSchools.length === 0 ? (
          <div className="rounded-xl border border-[#DEE4EF] bg-[#F6F8FC] p-8 text-center">
            <p className="text-[14.5px] font-semibold text-[#102044]">
              No active driving schools match that filter yet.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-3 rounded-lg bg-[#244DED] px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-[#193AC4]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {visibleSchools.map((school, idx) => (
                <motion.div
                  key={school.id}
                  layout={!reducedMotion}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{
                    duration: 0.32,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: SMOOTH_EASE,
                  }}
                >
                  <SchoolCard school={school} variant="grid" />
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        )}

        {/* Showcase Footer Bar */}
        <div className="flex flex-col items-start gap-2.5 border-t border-[#DEE4EF] pt-3.5 text-[12.5px] sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-[#64748B]">
            Showing {visibleSchools.length} {selectedCity === 'all' ? 'featured & active' : `in ${selectedCity}`}
          </span>
          <Link
            to={mapExplorerHref}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#C7D5FF] bg-[#EAF0FF] px-3 py-1.5 font-semibold text-[#244DED] transition hover:bg-[#E0E8FF] sm:min-h-0 sm:border-0 sm:bg-transparent sm:p-0 sm:hover:bg-transparent sm:hover:underline"
          >
            <span>Explore all {totalSchoolsCount} schools on map</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
