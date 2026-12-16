import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Car,
  ClipboardCheck,
  MapPin,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import SEOHead from '../components/ui/SEOHead.tsx';
import PageContainer from '../components/layout/PageContainer.tsx';
import Header from '../components/layout/Header.tsx';
import Footer from '../components/layout/Footer.tsx';
import FAQSection from '../components/sections/FAQSection.tsx';
import { type SearchSubmitParams } from '../components/marketplace/SearchBar.tsx';
import {
  HomeSearchShowcase,
  type ShowcaseCourseChip,
} from '../components/marketplace/HomeSearchShowcase.tsx';
import { SkylineFreelanceHero } from '@/components/ui/skyline-freelance-hero';
import { DEFAULT_TECH_PARTNERS } from '@/lib/tech-partners';
import {
  type CitySummary,
  type MarketplaceSchool,
  buildCitySummaries,
  filterAndSortSchools,
} from '../lib/catalog.ts';
import { fetchMarketplaceCatalog, searchLocationsIndia } from '../lib/marketplace-api.ts';

const SMOOTH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const ASSURANCE_ITEMS = [
  {
    icon: BadgeCheck,
    title: 'RTO-Licensed Schools Only',
    desc: 'Every partner school completes licence checks, KYC verification, and physical entrance pinning.',
  },
  {
    icon: Car,
    title: 'Dual-Control Safety Fleet',
    desc: 'Beginner car courses run on dual-pedal instructor cars across Manual, Sedan, and Automatic.',
  },
  {
    icon: MapPin,
    title: 'Verified School Gate Pins',
    desc: 'Open exact GPS coordinates to inspect travel distance before enrolling or request doorstep pickup.',
  },
  {
    icon: UserCheck,
    title: 'Flexible Slots & Trainer Choice',
    desc: 'Select live training windows set by each school and request doorstep pickup or a female instructor where offered.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Pin Your Area or City',
    desc: 'Search your locality, PIN code, or tap Near Me to rank driving schools by real distance.',
  },
  {
    num: '02',
    title: 'Pick Package & Slot',
    desc: 'Compare transparent fees for Car Manual, Car Automatic, or Bike courses, plus morning or evening slots.',
  },
  {
    num: '03',
    title: 'Pay Online or At School',
    desc: 'Confirm immediately via Razorpay or reserve your batch free and pay directly at the school counter.',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const reducedMotion = Boolean(useReducedMotion());
  const [schools, setSchools] = useState<MarketplaceSchool[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [courseChip, setCourseChip] = useState<ShowcaseCourseChip>('all');
  const [pickupOnly, setPickupOnly] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    fetchMarketplaceCatalog()
      .then((rows) => {
        if (active) setSchools(rows);
      })
      .catch(() => {
        // Silent degradation handled cleanly in UI
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const cities: CitySummary[] = useMemo(() => buildCitySummaries(schools), [schools]);

  const activeCityObj = useMemo(
    () => cities.find((c) => c.name.toLowerCase() === selectedCity.toLowerCase()) ?? null,
    [cities, selectedCity],
  );

  const visibleSchools = useMemo(() => {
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

    const filtered = filterAndSortSchools(schools, {
      query: selectedCity === 'all' ? '' : selectedCity,
      vehicleType,
      transmission,
      pickupOnly,
      originLat: activeCityObj?.centerLat ?? null,
      originLng: activeCityObj?.centerLng ?? null,
      sortBy: selectedCity === 'all' ? 'recommended' : 'nearest',
    });
    return filtered.slice(0, 6);
  }, [schools, selectedCity, activeCityObj, courseChip, pickupOnly]);

  const mapExplorerHref = useMemo(() => {
    const sp = new URLSearchParams();
    if (selectedCity !== 'all') sp.set('q', selectedCity);
    if (courseChip !== 'all') sp.set('course', courseChip);
    if (pickupOnly) sp.set('pickup', '1');
    if (activeCityObj?.centerLat != null && activeCityObj?.centerLng != null) {
      sp.set('lat', String(activeCityObj.centerLat));
      sp.set('lng', String(activeCityObj.centerLng));
    }
    const qs = sp.toString();
    return `/schools${qs ? `?${qs}` : ''}`;
  }, [selectedCity, courseChip, pickupOnly, activeCityObj]);

  const handleHeroSearch = async (params: SearchSubmitParams) => {
    let lat = params.originLat ?? null;
    let lng = params.originLng ?? null;

    if ((lat == null || lng == null) && params.query) {
      const cityHit = cities.find((c) => c.name.toLowerCase() === params.query.toLowerCase());
      if (cityHit?.centerLat != null && cityHit?.centerLng != null) {
        lat = cityHit.centerLat;
        lng = cityHit.centerLng;
      } else {
        const hits = await searchLocationsIndia(params.query);
        if (hits[0]) {
          lat = hits[0].lat;
          lng = hits[0].lng;
        }
      }
    }

    const sp = new URLSearchParams();
    if (params.query) sp.set('q', params.query);
    if (params.course && params.course !== 'all') sp.set('course', params.course);
    if (params.startDate) sp.set('date', params.startDate);
    if (lat != null && lng != null) {
      sp.set('lat', String(lat));
      sp.set('lng', String(lng));
    }
    navigate(`/schools${sp.toString() ? `?${sp.toString()}` : ''}`);
  };

  return (
    <PageContainer>
      <SEOHead
        title="DriveShala — Search Verified Driving Schools & Book Courses Near You"
        description="Find RTO-verified motor driving schools near your exact location. Compare transparent Car Manual, Car Automatic & Bike training fees, check distances, and book online."
        canonical="https://driveshala.com"
      />
      <Header />

      <main className="bg-[#FAFAFA]">
        {/* Atmospheric Skyline Hero with Scroll-Scrubbed Live Search Popup & Tech Marquee */}
        <SkylineFreelanceHero
          brandName="DriveShala"
          badgeText="Exact Location Search · Verified Schools"
          headlineLine1="Find verified driving"
          headlineLine2="schools near your gate"
          subheadline="Search driving schools by city, landmark, or 6-digit PIN code. Compare courses, inspect exact distances, and reserve your batch online."
          primaryCtaLabel="Open Map Explorer"
          primaryCtaTo={mapExplorerHref}
          secondaryCtaLabel="Register Your School"
          secondaryCtaTo="/become-a-partner"
          trustedByText="Built & powered with"
          partners={DEFAULT_TECH_PARTNERS}
          showNavbar={false}
          tiltAngle={16}
          overflowVisibleShowcase
          showcaseContent={
            <HomeSearchShowcase
              totalSchoolsCount={schools.length}
              cities={cities}
              selectedCity={selectedCity}
              onSelectCity={setSelectedCity}
              courseChip={courseChip}
              onSelectCourseChip={setCourseChip}
              pickupOnly={pickupOnly}
              onTogglePickupOnly={() => setPickupOnly((prev) => !prev)}
              visibleSchools={visibleSchools}
              loading={loading}
              mapExplorerHref={mapExplorerHref}
              onSearch={(p) => void handleHeroSearch(p)}
              onResetFilters={() => {
                setSelectedCity('all');
                setCourseChip('all');
                setPickupOnly(false);
              }}
            />
          }
        />

        {/* Assurance Grid */}
        <section className="border-y border-[#0A0A0A]/10 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: SMOOTH_EASE }}
              className="mb-9 max-w-xl"
            >
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#666666]">
                Built for Clarity
              </p>
              <h2 className="mt-1 font-display text-[24px] font-bold tracking-tight text-[#0A0A0A] sm:text-[30px]">
                Transparent fees, verified school gates
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#0A0A0A]/12 bg-[#0A0A0A]/10 sm:grid-cols-2 lg:grid-cols-4">
              {ASSURANCE_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.06, ease: SMOOTH_EASE }}
                    className="bg-white p-6"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#0A0A0A]/12 bg-[#FAFAFA] text-[#0A0A0A]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-[15.5px] font-bold text-[#0A0A0A]">{item.title}</h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#404040]">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3-Step Booking Workflow */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: SMOOTH_EASE }}
            className="mb-9 max-w-xl"
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#666666]">
              How Booking Works
            </p>
            <h2 className="mt-1 font-display text-[24px] font-bold tracking-tight text-[#0A0A0A] sm:text-[30px]">
              From area search to steering wheel in 3 steps
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.52, delay: idx * 0.08, ease: SMOOTH_EASE }}
                whileHover={reducedMotion ? undefined : { y: -3 }}
                className="rounded-2xl border border-[#0A0A0A]/12 bg-white p-6 transition-shadow hover:shadow-sm"
              >
                <span className="inline-block rounded-md bg-[#0A0A0A] px-2.5 py-1 font-mono text-[12px] font-bold text-[#FAFAFA]">
                  {step.num}
                </span>
                <h3 className="mt-4 font-display text-[16.5px] font-bold text-[#0A0A0A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#0A0A0A]/65">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Free RTO Practice Mock Test CTA */}
        <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-18 lg:px-8">
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: SMOOTH_EASE }}
            className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#0A0A0A]/12 bg-white p-6 sm:p-8 lg:flex-row lg:items-center"
          >
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#0A0A0A]/15 bg-[#FAFAFA] px-2.5 py-1">
                <ClipboardCheck className="h-4 w-4 text-[#0A0A0A]" />
                <span className="font-mono text-[11px] font-semibold uppercase text-[#0A0A0A]">
                  Free LL Practice · 15 Official Rules Questions
                </span>
              </div>
              <h2 className="font-display text-[22px] font-bold tracking-tight text-[#0A0A0A] sm:text-[26px]">
                Preparing for your Learner&apos;s Licence test?
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-[#0A0A0A]/65">
                Practice mandatory road signs, Motor Vehicles Act provisions, and right-of-way rules with instant feedback before your RTO appointment.
              </p>
            </div>

            <Link
              to="/rto-practice"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-6 text-[13.5px] font-semibold text-[#FAFAFA] transition hover:bg-[#1C1C1C]"
            >
              <span>Start Free RTO Mock Test</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </section>

        {/* Partner Schools Strip */}
        <section className="border-t border-[#0A0A0A]/10 bg-white">
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: SMOOTH_EASE }}
            className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:px-8"
          >
            <div className="max-w-xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A0A0A]/55">
                For Motor Training Schools
              </p>
              <h2 className="mt-1 font-display text-[22px] font-bold tracking-tight text-[#0A0A0A] sm:text-[26px]">
                Own a driving school? Pin your gate &amp; accept online bookings
              </h2>
              <p className="mt-2 text-[14px] text-[#0A0A0A]/65">
                Get listed on DriveShala Search, configure packages and slots, and automate WhatsApp document renewal alerts.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://school.driveshala.com/register"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-5 text-[13.5px] font-semibold text-[#FAFAFA] transition hover:bg-[#1C1C1C]"
              >
                <ShieldCheck className="h-4 w-4 text-[#FAFAFA]" />
                <span>Register Your School</span>
              </a>
              <Link
                to="/become-a-partner"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#0A0A0A]/15 bg-[#FAFAFA] px-5 text-[13.5px] font-semibold text-[#0A0A0A] transition hover:border-[#0A0A0A]"
              >
                <span>Explore Partner Platform</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </section>

        <FAQSection />
      </main>

      <Footer />
    </PageContainer>
  );
}
