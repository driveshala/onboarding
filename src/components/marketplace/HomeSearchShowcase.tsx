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
    <div className="flex w-full flex-col bg-white text-left text-[#0A0A0A]">
      {/* Window Toolbar Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0A0A0A]/10 bg-[#FAFAFA] px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <img
            src="/brand/symbol_obsidian-transparent.svg"
            alt="DriveShala"
            className="h-5 w-5 shrink-0 object-contain"
          />
          <span className="font-mono text-[11.5px] font-bold tracking-tight text-[#0A0A0A]">
            DriveShala Search
          </span>
          <span className="hidden rounded-full border border-[#0A0A0A]/15 bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#0A0A0A]/75 sm:inline-flex">
            {totalSchoolsCount} active {totalSchoolsCount === 1 ? 'school' : 'schools'}
          </span>
        </div>

        <Link
          to={mapExplorerHref}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#0A0A0A]/18 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#0A0A0A] transition hover:border-[#0A0A0A] hover:bg-[#FAFAFA] sm:min-h-0"
        >
          <MapIcon className="h-3 w-3" />
          <span>Full Map Explorer</span>
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      {/* Interactive Search & Filters Body */}
      <div className="space-y-4 p-3.5 sm:p-6">
        <SearchBar cities={cities} onSearch={onSearch} />

        {/* City Hubs + Quick Course Filters */}
        <div className="flex flex-col gap-2.5 border-b border-[#0A0A0A]/10 pb-4">
          {/* City Hubs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <span className="mr-0.5 shrink-0 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#666666]">
              Hubs:
            </span>
            <button
              type="button"
              onClick={() => onSelectCity('all')}
              className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition active:scale-95 sm:min-h-0 ${
                selectedCity === 'all'
                  ? 'bg-[#0A0A0A] text-[#FAFAFA]'
                  : 'border border-[#0A0A0A]/15 bg-[#FAFAFA] text-[#0A0A0A] hover:border-[#0A0A0A]'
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
                      ? 'bg-[#0A0A0A] text-[#FAFAFA]'
                      : 'border border-[#0A0A0A]/15 bg-[#FAFAFA] text-[#0A0A0A] hover:border-[#0A0A0A]'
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
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
                  className={`h-7 shrink-0 rounded-lg px-2.5 text-[11.5px] transition ${
                    active
                      ? 'bg-[#0A0A0A] font-semibold text-[#FAFAFA]'
                      : 'border border-[#0A0A0A]/12 bg-white font-medium text-[#404040] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={onTogglePickupOnly}
              className={`h-7 shrink-0 rounded-lg px-2.5 text-[11.5px] transition ${
                pickupOnly
                  ? 'bg-[#0A0A0A] font-semibold text-[#FAFAFA]'
                  : 'border border-[#0A0A0A]/12 bg-white font-medium text-[#404040] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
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
                className="h-56 animate-pulse rounded-xl border border-[#0A0A0A]/10 bg-[#FAFAFA]"
              />
            ))}
          </div>
        ) : visibleSchools.length === 0 ? (
          <div className="rounded-xl border border-[#0A0A0A]/12 bg-[#FAFAFA] p-8 text-center">
            <p className="text-[14.5px] font-semibold text-[#0A0A0A]">
              No active driving schools match that filter yet.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-3 rounded-lg bg-[#0A0A0A] px-4 py-2 text-[12.5px] font-semibold text-[#FAFAFA]"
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
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0A0A0A]/10 pt-3.5 text-[12.5px]">
          <span className="font-mono text-[#666666]">
            Showing {visibleSchools.length} {selectedCity === 'all' ? 'featured & active' : `in ${selectedCity}`}
          </span>
          <Link
            to={mapExplorerHref}
            className="inline-flex items-center gap-1.5 font-semibold text-[#0A0A0A] hover:underline"
          >
            <span>Explore all {totalSchoolsCount} schools with map &amp; PIN distance</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
