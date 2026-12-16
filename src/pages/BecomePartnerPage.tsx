import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  MapPin,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import SEOHead from '../components/ui/SEOHead.tsx';
import PageContainer from '../components/layout/PageContainer.tsx';
import Header from '../components/layout/Header.tsx';
import Footer from '../components/layout/Footer.tsx';
import { SkylineFreelanceHero } from '@/components/ui/skyline-freelance-hero';
import { DEFAULT_TECH_PARTNERS } from '@/lib/tech-partners';

const BENEFITS = [
  {
    icon: MapPin,
    title: 'Exact Location Search',
    desc: 'Pin your driving school entrance so learners searching nearby cities or PIN codes find you by real distance.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Flexible Packages & Slots',
    desc: 'Manage Car Manual, Automatic, and Two-Wheeler plans, daily batch capacities, and online or pay-at-school checkout.',
  },
  {
    icon: ShieldCheck,
    title: 'Compliance & Student Portal',
    desc: 'Track learner progress cleanly in the cloud and automate WhatsApp reminders for expiring licences, insurance, and fitness docs.',
  },
];

const ONBOARDING_STEPS = [
  {
    num: '01',
    title: 'Register & Pin School',
    desc: 'Create your account on the School Portal and drop your exact entrance pin on the map.',
  },
  {
    num: '02',
    title: 'Upload RTO KYC & Photos',
    desc: 'Submit your Motor Training School licence and real training or office photographs.',
  },
  {
    num: '03',
    title: 'Configure & Go Live',
    desc: 'Publish your courses, slots, and accepted payment options to accept bookings across DriveShala.',
  },
];

const FAQS = [
  {
    q: 'Who can register on DriveShala?',
    a: 'Government-licensed Motor Training Schools across India can apply directly through the School Portal.',
  },
  {
    q: 'What can I manage after verification?',
    a: 'You control your course packages, pricing, daily batch timings, doorstep pickup and trainer options, school photos, exact map pin, and student records.',
  },
  {
    q: 'How are course fees and bookings managed?',
    a: 'Inside School Portal Settings, you configure your course packages, session counts, training batch timings, and whether learners pay online or at your school counter.',
  },
  {
    q: 'Are there automated document renewal alerts?',
    a: 'Yes. Verified schools receive an included Document Reminder trial to track Learner/Driving Licences, Insurance, PUC, Fitness, and Permits.',
  },
];

export default function BecomePartnerPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <PageContainer>
      <SEOHead
        title="Become a Partner School — DriveShala"
        description="Register your RTO-licensed driving school on DriveShala. Pin your location, configure courses and slots, and manage student admissions cleanly."
        canonical="https://driveshala.com/become-a-partner"
      />
      <Header />

      <main className="bg-[#FAFAFA] pb-16 sm:pb-20">
        <SkylineFreelanceHero
          brandName="DriveShala"
          badgeText="DriveShala Partner Platform"
          headlineLine1="Run your driving"
          headlineLine2="school like a pro"
          subheadline="List your pinned school location on DriveShala Search, manage course packages and training slots, and automate RTO document renewal alerts."
          primaryCtaLabel="Register Your School"
          primaryCtaHref="https://school.driveshala.com/register"
          secondaryCtaLabel="School Portal Login"
          secondaryCtaHref="https://school.driveshala.com/login"
          trustedByText="Built & powered with"
          partners={DEFAULT_TECH_PARTNERS}
          showNavbar={false}
          tiltAngle={16}
        />

        {/* Core Capabilities */}
        <section className="mx-auto max-w-6xl border-t border-[#0A0A0A]/10 px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#0A0A0A]/12 bg-white p-5 sm:p-6"
                >
                  <div className="mb-3.5 flex h-9 w-9 items-center justify-center rounded-lg border border-[#0A0A0A]/12 bg-[#FAFAFA] text-[#0A0A0A]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h2 className="font-display text-[16px] font-bold text-[#0A0A0A]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#0A0A0A]/65">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3-Step Onboarding */}
        <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 sm:pb-14 lg:px-8">
          <div className="mb-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
              How It Works
            </p>
            <h2 className="mt-1 font-display text-[22px] font-bold tracking-tight text-[#0A0A0A] sm:text-[26px]">
              Get listed in 3 steps
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {ONBOARDING_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-xl border border-[#0A0A0A]/12 bg-white p-5 sm:p-6"
              >
                <span className="inline-block rounded bg-[#0A0A0A] px-2.5 py-1 font-mono text-[11.5px] font-bold text-[#FAFAFA]">
                  {step.num}
                </span>
                <h3 className="mt-3.5 font-display text-[15.5px] font-bold text-[#0A0A0A]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#0A0A0A]/65">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Concise FAQ */}
        <section className="mx-auto max-w-3xl px-4 pb-8 sm:px-6 lg:px-8">
          <h2 className="mb-5 font-display text-[20px] font-bold tracking-tight text-[#0A0A0A] sm:text-[24px]">
            Common questions
          </h2>

          <div className="divide-y divide-[#0A0A0A]/10 overflow-hidden rounded-xl border border-[#0A0A0A]/12 bg-white">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[#FAFAFA]"
                  >
                    <span className="text-[14px] font-semibold text-[#0A0A0A]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#6B7280] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0A0A0A]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-[13.5px] leading-relaxed text-[#0A0A0A]/70">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <p className="mt-6 text-center text-[13px] text-[#0A0A0A]/60">
            Have a question before registering?{' '}
            <Link to="/contact" className="font-semibold text-[#0A0A0A] underline underline-offset-2">
              Contact our support team
            </Link>
            .
          </p>
        </section>
      </main>

      <Footer />
    </PageContainer>
  );
}
