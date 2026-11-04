import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

const partnerFaqs = [
  {
    q: 'Who can partner with DriveShala?',
    a: 'DriveShala partners with licensed Motor Training Schools and certified professional driving instructors across India. Whether you operate a multi-branch academy or teach as an independent instructor, DriveShala provides dedicated operational software and student acquisition.',
  },
  {
    q: 'Is the Driving School platform already live?',
    a: 'Yes! The DriveShala School Portal is live. Schools can register online directly via our onboarding portal, receive administrative verification within 24 hours, and immediately access candidate management and automated document renewal reminders with a 30-Day Free Trial.',
  },
  {
    q: 'What is the 30-Day Free Trial for Driving Schools?',
    a: 'Every registered school receives 30 days of full, unrestricted access to the automated Document Renewal Reminder service. You can upload vehicle fitness certificates, insurance policies, PUC, learner/driving licenses, and commercial permit renewals. Automated alerts are sent via WhatsApp to prevent costly RTO fines.',
  },
  {
    q: 'Can individual instructors apply independently?',
    a: 'Yes. Certified instructors can register directly through our Instructor program. If your school is already on DriveShala, your profile can be linked to your school fleet.',
  },
  {
    q: 'How does DriveShala verify partner credentials?',
    a: 'All partners undergo professional verification. For driving schools, our operations team verifies RTO training licenses and fleet records. For instructors, we review commercial driving licenses and safety credentials.',
  },
  {
    q: 'How do students discover my driving school?',
    a: 'DriveShala displays verified driving schools to thousands of local learners searching for RTO-approved training courses in their pin code or city, routing qualified admissions directly to your school.',
  },
]

export default function BecomePartnerPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageContainer>
      <SEOHead
        title="Become a Partner — DriveShala | Driving Schools & Certified Instructors"
        description="Partner with DriveShala. Modern cloud portal for driving schools with automated WhatsApp document renewals (30-day free trial) and dedicated mobile tools for certified instructors."
        canonical="https://driveshala.com/become-a-partner"
      />

      <Header />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-[#0A0D14] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(255,208,0,0.12),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 pt-28 sm:pt-36 lg:pt-44 pb-20 sm:pb-28 text-center">
          <div className="max-w-[760px] mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-bold tracking-wide uppercase text-[#FFD000] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#FFD000] animate-pulse" />
              Partnership Network &bull; India
            </div>

            <h1 className="text-[34px] sm:text-[48px] lg:text-[62px] font-black leading-[1.08] tracking-[-0.035em] text-white">
              Scale Your Driver Training with{' '}
              <span className="text-[#FFD000]">DriveShala</span>
            </h1>

            <p className="mt-6 text-[16px] sm:text-[18px] text-white/70 leading-[1.7] max-w-[620px] mx-auto">
              Whether you manage an RTO-licensed Motor Training School or teach as a certified instructor, DriveShala provides modern software, student growth, and automated compliance.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://school.driveshala.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 text-[15px] font-bold text-[#0A0D14] bg-[#FFD000] rounded-xl hover:bg-[#FFE600] transition-all duration-300 active:scale-[0.98] text-center shadow-[0_4px_24px_rgba(255,208,0,0.3)]"
              >
                Register Driving School (Free Trial)
              </a>
              <Link
                to="/become-a-partner/instructor"
                className="w-full sm:w-auto px-7 py-4 text-[14px] font-semibold text-white/80 border border-white/20 rounded-xl hover:bg-white/[0.05] hover:border-white/40 transition-all duration-300 text-center"
              >
                Join as an Instructor →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Choose Your Pathway ── */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-slate-200">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[600px] mx-auto text-center mb-16">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A0D14] bg-[#FFD000]/30 px-3 py-1 rounded-md mb-3">
              Tailored Programs
            </span>
            <h2 className="text-[28px] sm:text-[38px] lg:text-[44px] font-extrabold tracking-[-0.03em] text-[#0A0D14]">
              Two Ways to Partner
            </h2>
            <p className="mt-3 text-[15px] text-slate-600">
              Select your role to access purpose-built tools and dedicated support.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Driving School Card */}
            <div className="relative p-8 sm:p-10 rounded-3xl bg-[#0A0D14] text-white border border-slate-800 shadow-xl overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFD000]/10 rounded-full blur-2xl pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] px-3 py-1 rounded-md bg-[#FFD000] text-[#0A0D14]">
                    For Driving Schools
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                    Live Portal
                  </span>
                </div>

                <h3 className="text-[24px] sm:text-[28px] font-black tracking-tight text-white mb-3">
                  DriveShala School Portal
                </h3>
                <p className="text-[15px] text-white/70 leading-relaxed mb-6">
                  Complete cloud operating system for motor training schools. Candidate rosters, Form 5 logs, fleet management, and automated WhatsApp renewal alerts.
                </p>

                {/* Free Trial Banner */}
                <div className="p-4 rounded-xl bg-white/[0.06] border border-[#FFD000]/30 mb-8">
                  <div className="flex items-center gap-3">
                    <span className="text-[18px]">✨</span>
                    <div>
                      <h4 className="text-[13px] font-bold text-white">
                        30-Day Free Trial Included
                      </h4>
                      <p className="text-[12px] text-white/60">
                        Unlimited Document Renewal alerts (LL, DL, Fitness, Insurance, PUC, Permit).
                      </p>
                    </div>
                  </div>
                </div>

                <ul className="space-y-3 mb-8 text-[14px] text-white/80">
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFD000]" />
                    Online Student Admissions & Payment Tracking
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFD000]" />
                    Automated WhatsApp Expiry Alerts
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFD000]" />
                    Multi-Instructor & Dual-Control Fleet Scheduling
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFD000]" />
                    Permit Renewal & RTO Compliance Vault
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://school.driveshala.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 px-6 rounded-xl font-bold text-[14px] text-[#0A0D14] bg-[#FFD000] hover:bg-[#FFE600] transition-colors text-center"
                >
                  Register School (Free Trial)
                </a>
                <Link
                  to="/become-a-partner/school"
                  className="py-3.5 px-5 rounded-xl font-semibold text-[13px] text-white/80 border border-white/20 hover:bg-white/[0.05] transition-colors text-center"
                >
                  Learn More →
                </Link>
              </div>
            </div>

            {/* Instructor Card */}
            <div className="relative p-8 sm:p-10 rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] px-3 py-1 rounded-md bg-slate-100 text-slate-700">
                    For Instructors
                  </span>
                  <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                    Mobile Network
                  </span>
                </div>

                <h3 className="text-[24px] sm:text-[28px] font-black tracking-tight text-[#0A0D14] mb-3">
                  DriveShala Instructor
                </h3>
                <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                  Dedicated mobile experience for professional trainers. Receive steady student bookings, manage lesson hours, and get paid transparently.
                </p>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 mb-8">
                  <div className="flex items-center gap-3">
                    <span className="text-[18px]">🚗</span>
                    <div>
                      <h4 className="text-[13px] font-bold text-slate-900">
                        Work Autonomously
                      </h4>
                      <p className="text-[12px] text-slate-500">
                        Teach students in your local area with full calendar control.
                      </p>
                    </div>
                  </div>
                </div>

                <ul className="space-y-3 mb-8 text-[14px] text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0A0D14]" />
                    Verified, motivated learner bookings
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0A0D14]" />
                    Mobile lesson logs & practical test readiness check
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0A0D14]" />
                    Direct weekly bank payouts
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0A0D14]" />
                    Student ratings & verified instructor badges
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/become-a-partner/instructor"
                  className="flex-1 py-3.5 px-6 rounded-xl font-bold text-[14px] text-white bg-[#0A0D14] hover:bg-black transition-colors text-center"
                >
                  Instructor Overview →
                </Link>
                <a
                  href="mailto:support@driveshala.com?subject=Instructor%20Partnership"
                  className="py-3.5 px-5 rounded-xl font-semibold text-[13px] text-slate-700 border border-slate-200 hover:border-slate-300 transition-colors text-center"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Partner FAQ ── */}
      <section className="py-20 bg-[#FAFAFC] border-b border-slate-200">
        <div className="max-w-[720px] mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A0D14] bg-[#FFD000]/30 px-3 py-1 rounded-md mb-3">
              FAQ
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.03em] text-[#0A0D14]">
              Common Partnership Questions
            </h2>
          </div>

          <div className="space-y-3">
            {partnerFaqs.map((faq, i) => {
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
          <div className="max-w-[560px] mx-auto">
            <h2 className="text-[30px] sm:text-[42px] font-black leading-tight text-white mb-4">
              Join the DriveShala Network
            </h2>
            <p className="text-[15px] text-white/70 leading-relaxed mb-8">
              Step into the future of automotive training. Register your driving school or apply as a certified instructor today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://school.driveshala.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 text-[15px] font-bold text-[#0A0D14] bg-[#FFD000] rounded-xl hover:bg-[#FFE600] transition-all duration-300 active:scale-[0.98] shadow-[0_4px_24px_rgba(255,208,0,0.3)] text-center"
              >
                Register Driving School (Free Trial)
              </a>
              <Link
                to="/become-a-partner/instructor"
                className="w-full sm:w-auto px-7 py-4 text-[14px] font-semibold text-white/80 border border-white/20 rounded-xl hover:bg-white/[0.05] transition-all duration-300 text-center"
              >
                Apply as Instructor →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </PageContainer>
  )
}
