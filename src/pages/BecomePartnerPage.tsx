import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

const partnerFaqs = [
  {
    q: 'Who can partner with DriveShala?',
    a: 'Licensed Motor Training Schools and certified professional driving instructors across India. Whether you operate a multi-branch school or teach independently, we provide dedicated software and student acquisition.',
  },
  {
    q: 'Is the school portal live?',
    a: 'Yes. The DriveShala School Portal is live. Schools can register at school.driveshala.com, get verified within 24 hours, and immediately access student management and document renewal reminders with a 30-day free trial.',
  },
  {
    q: 'What is the 30-day free trial?',
    a: 'Every registered school gets 30 days of full access to automated document renewal reminders. Upload vehicle fitness certificates, insurance, PUC, LL/DL, and permit renewals. WhatsApp alerts are sent automatically before expiry.',
  },
  {
    q: 'Can individual instructors apply?',
    a: 'Yes. Certified instructors can register directly through the Instructor program. If your school is already on DriveShala, your profile can be linked to it.',
  },
  {
    q: 'How does verification work?',
    a: 'For schools: we verify RTO training licenses and fleet records. For instructors: we review commercial driving licenses and safety credentials. All verifications are completed by our operations team.',
  },
  {
    q: 'How do students find my school?',
    a: 'DriveShala lists verified schools to learners searching for training in their city or pin code. Qualified student enquiries are routed directly to your portal.',
  },
]

export default function BecomePartnerPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageContainer>
      <SEOHead
        title="Become a Partner — DriveShala | Driving Schools & Certified Instructors"
        description="Partner with DriveShala. Cloud portal for driving schools with automated WhatsApp document renewals (30-day free trial) and dedicated tools for certified instructors."
        canonical="https://driveshala.com/become-a-partner"
      />

      <Header />

      {/* Hero */}
      <section className="bg-[#0A0D14] text-white">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10 pt-28 sm:pt-36 lg:pt-44 pb-16 sm:pb-24 text-center">
          <div className="max-w-[640px] mx-auto">
            <p className="text-[13px] text-white/40 font-medium mb-5">
              For driving schools and instructors
            </p>

            <h1 className="text-[32px] sm:text-[44px] lg:text-[52px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
              Grow your driving school with DriveShala
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] text-white/50 leading-[1.7] max-w-[500px] mx-auto">
              Whether you manage an RTO-licensed motor training school or teach as a certified instructor, DriveShala provides the software and student pipeline you need.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="https://school.driveshala.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 text-[14px] font-semibold text-[#0A0D14] bg-[#FFD000] rounded-xl hover:bg-[#E5BC00] transition-colors text-center"
              >
                Register driving school
              </a>
              <Link
                to="/become-a-partner/instructor"
                className="w-full sm:w-auto px-6 py-3.5 text-[14px] font-medium text-white/60 border border-white/12 rounded-xl hover:text-white hover:border-white/25 transition-colors text-center"
              >
                Join as an instructor
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Two pathways */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">
          <div className="max-w-[480px] mb-12">
            <h2 className="text-[26px] sm:text-[34px] font-extrabold tracking-[-0.025em] text-[#0A0D14]">
              Two ways to partner
            </h2>
            <p className="mt-3 text-[15px] text-brand-body">
              Choose the path that fits your role.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl">
            {/* School */}
            <div className="p-7 sm:p-9 rounded-2xl bg-[#0A0D14] text-white border border-slate-800">
              <div className="flex items-center justify-between mb-5">
                <span className="text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded bg-[#FFD000] text-[#0A0D14]">
                  For Schools
                </span>
                <span className="text-[11px] font-medium text-emerald-400">
                  Live
                </span>
              </div>

              <h3 className="text-[22px] sm:text-[24px] font-bold tracking-tight text-white mb-2">
                School Portal
              </h3>
              <p className="text-[14px] text-white/55 leading-relaxed mb-6">
                Cloud operating system for motor training schools. Candidate management, fleet scheduling, and automated WhatsApp renewal alerts.
              </p>

              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/8 mb-6">
                <h4 className="text-[13px] font-semibold text-white mb-1">30-day free trial included</h4>
                <p className="text-[12px] text-white/45">
                  Document renewal alerts for LL, DL, Fitness, Insurance, PUC, and Permit.
                </p>
              </div>

              <ul className="space-y-2.5 mb-6 text-[13px] text-white/65">
                <li className="flex items-center gap-2.5">
                  <span className="w-1 h-1 rounded-full bg-white/40" />
                  Online student admissions and payment tracking
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1 h-1 rounded-full bg-white/40" />
                  Automated WhatsApp expiry alerts
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1 h-1 rounded-full bg-white/40" />
                  Multi-instructor and fleet scheduling
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1 h-1 rounded-full bg-white/40" />
                  Permit renewal and RTO compliance vault
                </li>
              </ul>

              <div className="pt-5 border-t border-white/8 flex flex-col sm:flex-row gap-2.5">
                <a
                  href="https://school.driveshala.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-5 rounded-lg font-semibold text-[14px] text-[#0A0D14] bg-[#FFD000] hover:bg-[#E5BC00] transition-colors text-center"
                >
                  Register school
                </a>
                <Link
                  to="/become-a-partner/school"
                  className="py-3 px-4 rounded-lg font-medium text-[13px] text-white/60 border border-white/12 hover:text-white transition-colors text-center"
                >
                  Learn more
                </Link>
              </div>
            </div>

            {/* Instructor */}
            <div className="p-7 sm:p-9 rounded-2xl bg-white text-slate-900 border border-slate-200">
              <div className="flex items-center justify-between mb-5">
                <span className="text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded bg-slate-100 text-slate-600">
                  For Instructors
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  Mobile
                </span>
              </div>

              <h3 className="text-[22px] sm:text-[24px] font-bold tracking-tight text-[#0A0D14] mb-2">
                Instructor Network
              </h3>
              <p className="text-[14px] text-slate-500 leading-relaxed mb-6">
                Dedicated mobile experience for professional trainers. Receive steady bookings, manage lessons, and get paid transparently.
              </p>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 mb-6">
                <h4 className="text-[13px] font-semibold text-slate-900 mb-1">Work on your terms</h4>
                <p className="text-[12px] text-slate-500">
                  Teach students in your area with full calendar control.
                </p>
              </div>

              <ul className="space-y-2.5 mb-6 text-[13px] text-slate-500">
                <li className="flex items-center gap-2.5">
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  Verified, motivated learner bookings
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  Mobile lesson logs and test readiness tracking
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  Direct weekly bank payouts
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  Student ratings and verified badges
                </li>
              </ul>

              <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
                <Link
                  to="/become-a-partner/instructor"
                  className="flex-1 py-3 px-5 rounded-lg font-semibold text-[14px] text-white bg-[#0A0D14] hover:bg-[#171d2d] transition-colors text-center"
                >
                  Instructor overview
                </Link>
                <a
                  href="mailto:support@driveshala.com?subject=Instructor%20Partnership"
                  className="py-3 px-4 rounded-lg font-medium text-[13px] text-slate-600 border border-slate-200 hover:border-slate-300 transition-colors text-center"
                >
                  Contact us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24 bg-[#F9FAFB]">
        <div className="max-w-[680px] mx-auto px-5 sm:px-6">
          <div className="mb-10">
            <h2 className="text-[26px] sm:text-[34px] font-extrabold tracking-[-0.025em] text-[#0A0D14]">
              Common questions
            </h2>
          </div>

          <div className="space-y-1">
            {partnerFaqs.map((faq, i) => {
              const isOpen = openFaq === i
              return (
                <div
                  key={i}
                  className={`rounded-lg transition-colors ${isOpen ? 'bg-white' : ''}`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className={`text-[15px] font-medium pr-4 ${isOpen ? 'text-[#0A0D14] font-semibold' : 'text-[#0A0D14]'}`}>
                      {faq.q}
                    </span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className={`flex-shrink-0 transition-transform duration-200 text-brand-muted ${isOpen ? 'rotate-180' : ''}`}
                    >
                      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-250 ease-out ${
                      isOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-5 pb-4 text-[14px] text-brand-body leading-[1.75]">
                      {faq.a}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0A0D14] text-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10 text-center">
          <div className="max-w-[480px] mx-auto">
            <h2 className="text-[28px] sm:text-[36px] font-extrabold leading-tight text-white mb-4">
              Join the DriveShala network
            </h2>
            <p className="text-[15px] text-white/45 leading-relaxed mb-8">
              Register your driving school or apply as a certified instructor.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="https://school.driveshala.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 text-[14px] font-semibold text-[#0A0D14] bg-[#FFD000] rounded-xl hover:bg-[#E5BC00] transition-colors text-center"
              >
                Register driving school
              </a>
              <Link
                to="/become-a-partner/instructor"
                className="w-full sm:w-auto px-6 py-3.5 text-[14px] font-medium text-white/60 border border-white/12 rounded-xl hover:text-white hover:border-white/25 transition-colors text-center"
              >
                Apply as instructor
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </PageContainer>
  )
}
