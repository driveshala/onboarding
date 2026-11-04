import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import SectionWrapper from '../components/layout/SectionWrapper'

const instructorFaqs = [
  {
    q: 'Who is eligible to become a DriveShala Instructor?',
    a: 'Any certified driving instructor with valid commercial driving credentials, a spotless driving record, and a passion for teaching modern, defensive driving techniques is welcome to apply. We value patience, punctuality, and student empathy.',
  },
  {
    q: 'Do I need to be affiliated with a registered driving school?',
    a: 'No. DriveShala supports both independent certified instructors and instructors affiliated with existing partner motor training schools. If your driving school is already registered on DriveShala, your instructor profile can be linked directly.',
  },
  {
    q: 'What tools will instructors receive?',
    a: 'Instructors receive a dedicated mobile application for managing real-time lesson schedules, candidate session progress, route checklists, and student feedback.',
  },
  {
    q: 'How does the instructor onboarding process work?',
    a: 'Submit your interest through our instructor pathway. Our team validates your commercial driving badge and licensing, followed by a brief orientation on platform safety standards and student etiquette.',
  },
  {
    q: 'Will I be able to set my own hourly availability?',
    a: 'Yes. The instructor mobile app gives you complete autonomy over your calendar. Set your teaching slots, accept or reschedule lessons, and take time off according to your preferences.',
  },
  {
    q: 'What kind of earnings and payout support does DriveShala provide?',
    a: 'DriveShala offers transparent compensation with direct bank payouts for completed training sessions, eliminating delays and cash-handling friction.',
  },
]

export default function PartnerInstructorPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageContainer>
      <SEOHead
        title="Become an Instructor — DriveShala | Professional Driving Instructor Partnership"
        description="Join DriveShala as a certified driving instructor. Access our dedicated mobile app for managing schedules, candidate progress, and earnings with top-tier student matching."
        canonical="https://driveshala.com/become-a-partner/instructor"
      />

      <Header />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-[#0A0D14] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(255,208,0,0.12),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 pt-28 sm:pt-36 lg:pt-44 pb-20 sm:pb-28">
          <div className="max-w-[720px]">
            <Link
              to="/become-a-partner"
              className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-wider uppercase text-white/60 hover:text-[#FFD000] transition-colors duration-300 mb-6 group"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="transition-transform duration-300 group-hover:-translate-x-1">
                <path d="M13 8H3M7 4L3 8L7 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Partnership Pathways
            </Link>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-bold tracking-wide uppercase text-[#FFD000] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#FFD000] animate-pulse" />
              Certified Instructor Network
            </div>

            <h1 className="text-[34px] sm:text-[48px] lg:text-[62px] font-black leading-[1.08] tracking-[-0.035em] text-white">
              Teach Driving. Inspire Confidence.{' '}
              <span className="text-[#FFD000]">Earn More.</span>
            </h1>

            <p className="mt-6 text-[16px] sm:text-[18px] text-white/70 leading-[1.7] max-w-[580px]">
              Join India's premier mobility education platform. Connect with serious learners, set your own working hours, and manage lessons seamlessly with modern mobile tools.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="mailto:support@driveshala.com?subject=Instructor%20Partnership%20Application"
                className="px-8 py-4 text-[15px] font-bold text-[#0A0D14] bg-[#FFD000] rounded-xl hover:bg-[#FFE600] transition-all duration-300 active:scale-[0.98] text-center shadow-[0_4px_24px_rgba(255,208,0,0.3)] flex items-center justify-center gap-2"
              >
                Apply as an Instructor
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <Link
                to="/become-a-partner/school"
                className="px-7 py-4 text-[14px] font-semibold text-white/80 border border-white/20 rounded-xl hover:bg-white/[0.05] hover:border-white/40 transition-all duration-300 text-center"
              >
                I Manage a Driving School →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Join ── */}
      <SectionWrapper background="white">
        <div className="max-w-[620px] mx-auto text-center mb-16">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A0D14] bg-[#FFD000]/30 px-3 py-1 rounded-md mb-3">
            Instructor Advantages
          </span>
          <h2 className="text-[28px] sm:text-[38px] lg:text-[44px] font-extrabold tracking-[-0.03em] text-[#0A0D14]">
            Why Top Instructors Partner with DriveShala
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {[
            {
              title: 'Guaranteed Qualified Learners',
              text: 'Receive motivated learners who have cleared their Learner License (LL) test and are eager to complete hands-on practical road training.',
            },
            {
              title: 'Flexible Schedule & Complete Autonomy',
              text: 'Choose your teaching days, preferred morning or evening slots, and radius of operation. You remain in control of your daily hours.',
            },
            {
              title: 'Dedicated Mobile Workflow',
              text: 'View upcoming student slots, track session completion checkpoints, and submit lesson verification with zero paperwork.',
            },
            {
              title: 'Transparent, Direct Payouts',
              text: 'Every training milestone is logged digitally. Get paid directly into your verified bank account with itemized statements.',
            },
            {
              title: 'Professional Reputation Building',
              text: 'Earn verified student ratings and badges that enhance your standing as an elite, safety-certified professional trainer.',
            },
          ].map((item, i) => (
            <div
              key={item.title}
              className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#0A0D14] transition-all duration-200 flex items-start gap-5"
            >
              <span className="text-[22px] font-black text-[#0A0D14]/20 select-none flex-shrink-0 pt-0.5">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-[17px] font-bold text-[#0A0D14] mb-1">
                  {item.title}
                </h3>
                <p className="text-[14px] text-slate-600 leading-relaxed">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* ── Mobile Experience ── */}
      <section className="py-20 bg-[#FAFAFC] border-t border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[600px] mx-auto text-center mb-16">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A0D14] bg-[#FFD000]/30 px-3 py-1 rounded-md mb-3">
              Field Ready
            </span>
            <h2 className="text-[28px] sm:text-[38px] font-extrabold tracking-[-0.03em] text-[#0A0D14]">
              Mobile First Tools for the Road
            </h2>
            <p className="mt-3 text-[15px] text-slate-600">
              Designed specifically for in-vehicle use with quick taps and crystal clear visibility.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: 'Daily Roster & Timeline',
                text: 'See your day at a glance — student names, pickup locations, and assigned training vehicle numbers.',
              },
              {
                title: 'Session Curriculum Log',
                text: 'Mark off defensive driving maneuvers: reverse parking, highway overtaking, hill starts, and emergency braking.',
              },
              {
                title: 'Student Progress Milestones',
                text: 'Keep track of student confidence metrics and readiness for the official RTO practical driving test.',
              },
              {
                title: 'Instant Chat & Directions',
                text: 'Direct communication channels with learners and built-in navigation to scheduled meeting points.',
              },
              {
                title: 'Real-time Earnings Tab',
                text: 'Track session credits, approved hours, incentives, and bank transfer receipts transparently.',
              },
              {
                title: 'Offline Sync Support',
                text: 'Continue logging lesson completions even when driving through low-connectivity cell zones.',
              },
            ].map((card, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-white border border-slate-200 hover:border-slate-300 transition-all duration-200"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-[#FFD000] mb-3" />
                <h3 className="text-[16px] font-bold text-[#0A0D14] mb-2">
                  {card.title}
                </h3>
                <p className="text-[13px] text-slate-600 leading-relaxed">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 bg-white">
        <div className="max-w-[720px] mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A0D14] bg-[#FFD000]/30 px-3 py-1 rounded-md mb-3">
              FAQ
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.03em] text-[#0A0D14]">
              Instructor Questions
            </h2>
          </div>

          <div className="space-y-3">
            {instructorFaqs.map((faq, i) => {
              const isOpen = openFaq === i
              return (
                <div
                  key={i}
                  className={`bg-white rounded-xl border transition-all duration-200 ${
                    isOpen ? 'border-[#0A0D14] shadow-sm' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[15px] font-bold pr-4 text-[#0A0D14] group-hover:text-black">
                      {faq.q}
                    </span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      className={`flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                    >
                      <path
                        d="M8 3V13M3 8H13"
                        stroke="#0A0D14"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-out ${
                      isOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 pb-5 text-[14px] text-slate-600 leading-[1.75] border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="relative py-20 bg-[#0A0D14] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_120%,rgba(255,208,0,0.15),transparent)]" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 text-center">
          <div className="max-w-[540px] mx-auto">
            <h2 className="text-[30px] sm:text-[40px] font-black leading-tight text-white mb-4">
              Step Into the Future of Driver Training
            </h2>
            <p className="text-[15px] text-white/70 leading-relaxed mb-8">
              Join our network of verified driving instructors and elevate your teaching career today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:support@driveshala.com?subject=Instructor%20Partnership%20Application"
                className="w-full sm:w-auto px-8 py-4 text-[15px] font-bold text-[#0A0D14] bg-[#FFD000] rounded-xl hover:bg-[#FFE600] transition-all duration-300 active:scale-[0.98] shadow-[0_4px_24px_rgba(255,208,0,0.3)]"
              >
                Apply as an Instructor →
              </a>
              <Link
                to="/become-a-partner/school"
                className="w-full sm:w-auto px-7 py-4 text-[14px] font-semibold text-white/80 border border-white/20 rounded-xl hover:bg-white/[0.05] transition-all duration-300 text-center"
              >
                Register a Driving School
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </PageContainer>
  )
}
