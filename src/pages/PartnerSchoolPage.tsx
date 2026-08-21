import { Link } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

import SectionWrapper from '../components/layout/SectionWrapper'
import { useState } from 'react'

const schoolFaqs = [
  { q: 'What types of driving schools can partner with DriveShala?', a: 'DriveShala welcomes driving schools of all sizes — from single-location operations to multi-branch institutions. Whether you train ten students or ten thousand, the platform is designed to scale with your operations and improve your digital presence.' },
  { q: 'What platform will driving schools use?', a: 'Driving schools will access a dedicated desktop-oriented management platform. This is purpose-built for the administrative and operational needs of school leadership, including instructor management, course scheduling, student pipelines, and booking oversight.' },
  { q: 'When will the school platform be available?', a: 'The DriveShala School platform is in its final development phase and will be available soon for direct desktop access. Schools that express interest early will be prioritized during the initial rollout and receive early access to the platform.' },
  { q: 'Can I apply before the desktop platform launches?', a: 'Yes. Expressing interest now is strongly encouraged. Early applicants receive priority consideration, direct communication from the DriveShala partnerships team, and first access to the platform when it becomes available in their region.' },
  { q: 'Is there a cost to join DriveShala?', a: 'Partnership details, including any applicable fee structures, will be communicated transparently during the onboarding process. DriveShala is committed to creating value for its school partners and ensuring the economics work for both sides.' },
  { q: 'How does DriveShala help schools acquire students?', a: 'DriveShala provides schools with a premium digital listing visible to learners searching for driving education in their area. The platform handles discovery, inquiry routing, and booking facilitation — driving qualified students directly to your school.' },
  { q: 'Can I manage multiple instructors through the platform?', a: 'Yes. The school desktop platform is designed for multi-instructor management. You can assign instructors to courses, manage their schedules, track their session records, and maintain operational oversight across your entire team.' },
  { q: 'What verification is required for schools?', a: 'DriveShala verifies all school partners to maintain platform quality. This includes validation of licensing, operational credentials, and a brief onboarding conversation to ensure alignment with platform standards and learner expectations.' },
  { q: 'Will my school get its own branded profile?', a: 'Yes. Each school receives a professional, branded profile page within the DriveShala platform. This profile showcases your courses, instructors, vehicle fleet, and other relevant details in a premium, trust-building format.' },
  { q: 'Is DriveShala available in my city?', a: 'DriveShala is launching in select cities initially and expanding based on demand and partner interest. Submitting your application from any location helps us prioritize expansion decisions and plan regional rollouts accordingly.' },
  { q: 'What happens after I submit my application?', a: 'The DriveShala partnerships team reviews your submission, contacts you for a brief verification and alignment discussion, and adds you to the onboarding queue. When the platform launches in your region, you receive access and full onboarding support.' },
  { q: 'Can my school also have individual instructor profiles?', a: 'Yes. Within a school partnership, individual instructors associated with your school can also have their own profiles on the platform. This gives learners visibility into the specific instructors available and helps build trust at both the school and instructor level.' },
]

export default function PartnerSchoolPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageContainer>
      <SEOHead
        title="Apply as a Driving School — DriveShala | School Partnership Program"
        description="Partner with DriveShala as a driving school. Access a dedicated desktop management platform for student acquisition, instructor management, and operational excellence. School platform coming soon."
        canonical="https://driveshala.com/become-a-partner/school"
      />

      <Header />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(33,164,83,0.04),transparent_60%)]" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 lg:pt-40 pb-16 sm:pb-20 lg:pb-28">
          <div className="max-w-[640px]">
            <Link to="/become-a-partner" className="inline-flex items-center gap-2 text-[13px] font-semibold text-brand-muted hover:text-brand-dark transition-colors duration-300 mb-6 group">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="transition-transform duration-300 group-hover:-translate-x-1">
                <path d="M13 8H3M7 4L3 8L7 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              All Partnership Options
            </Link>
            <h1 className="mt-2 text-[30px] sm:text-[40px] lg:text-[52px] font-extrabold leading-[1.1] tracking-[-0.035em] text-brand-dark">
              Apply as a{' '}
              <span className="text-gradient">Driving School</span>
            </h1>
            <p className="mt-5 text-[15px] sm:text-[17px] lg:text-[18px] text-brand-body leading-[1.75] max-w-[520px]">
              Bring your driving school onto a modern digital platform. Manage instructors, courses,
              student pipelines, and bookings through a comprehensive desktop experience designed
              for operational leadership and sustainable growth.
            </p>
            <div className="mt-8 bg-brand-surface rounded-xl p-5 border border-brand-border/50 max-w-md">
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-brand-yellow mb-2">Platform Availability</p>
              <p className="text-[14px] text-brand-body leading-[1.7]">
                The DriveShala School platform will be available soon for direct desktop access.
                Express interest now to receive priority access during launch.
              </p>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to="/register-school"
                className="px-7 py-3.5 text-[14px] font-semibold text-brand-dark bg-brand-yellow rounded-xl hover:bg-[#e09a1f] transition-all duration-300 active:scale-[0.98] text-center shadow-[0_2px_12px_-2px_rgba(245,166,35,0.4)]"
              >
                Register Your School →
              </Link>
              <a
                href="mailto:support@driveshala.com?subject=Driving%20School%20Partnership%20Interest"
                className="px-7 py-3.5 text-[14px] font-semibold text-brand-body border-2 border-brand-border rounded-xl hover:border-brand-yellow/15 transition-all duration-300 active:scale-[0.98] text-center"
              >
                Express Interest
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Partner ── */}
      <SectionWrapper background="light">
        <div className="max-w-[580px] mx-auto text-center mb-10 sm:mb-16">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">Why Join</span>
          <h2 className="text-[26px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
            Why Schools Choose{' '}
            <span className="text-brand-yellow">DriveShala</span>
          </h2>
        </div>
        <div className="max-w-3xl mx-auto">
          {[
            { title: 'Premium Digital Presence', text: 'Your school is presented to learners through a professional, branded interface that communicates quality, trust, and operational maturity.' },
            { title: 'Streamlined Student Acquisition', text: 'Receive inquiries and bookings from learners actively searching for driving education. Let the platform work as your digital acquisition channel.' },
            { title: 'Structured Operational Flow', text: 'Manage courses, instructor assignments, lesson schedules, and student records through a unified desktop experience designed for clarity.' },
            { title: 'Multi-Instructor Management', text: 'Assign instructors, monitor their schedules, track session records, and maintain oversight across your entire team from one dashboard.' },
            { title: 'Scalable Digital Workflow', text: 'Whether you serve a neighborhood or an entire city, the platform scales with your operations without adding administrative complexity.' },
            { title: 'Modern Brand Association', text: 'Being listed on DriveShala signals modern, technology-forward operations — a credibility marker that resonates with today\'s learners.' },
          ].map((item, i) => (
            <div key={item.title} className={`flex gap-4 sm:gap-6 py-6 sm:py-7 group ${i < 5 ? 'border-b border-brand-border' : ''}`}>
              <span className="text-[36px] sm:text-[44px] font-extrabold leading-none text-brand-dark/[0.04] select-none flex-shrink-0 tracking-tighter">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="pt-1">
                <h3 className="text-[17px] sm:text-[18px] font-bold text-brand-dark mb-1.5 tracking-tight group-hover:text-brand-yellow transition-colors duration-300">{item.title}</h3>
                <p className="text-[14px] sm:text-[15px] text-brand-body leading-[1.7]">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* ── Desktop Experience ── */}
      <SectionWrapper background="white">
        <div className="max-w-[580px] mx-auto text-center mb-10 sm:mb-16">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">Product</span>
          <h2 className="text-[26px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
            Your Desktop{' '}
            <span className="text-brand-yellow">Platform</span>
          </h2>
          <p className="mt-4 text-[15px] lg:text-[17px] text-brand-body leading-[1.75] max-w-[480px] mx-auto">
            The DriveShala School platform is built to be your operational command center.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {[
            { title: 'Operations Dashboard', text: 'A comprehensive view of your school\'s daily operations, bookings, and instructor activities.' },
            { title: 'Student Pipeline', text: 'Track prospective students from initial inquiry through enrollment to lesson completion.' },
            { title: 'Instructor Management', text: 'Assign instructors to courses, manage schedules, and monitor performance across your team.' },
            { title: 'Course Administration', text: 'Create and manage course packages, define pricing, and structure lesson sequences.' },
            { title: 'Booking Oversight', text: 'View all bookings across your organization with clear status tracking and scheduling tools.' },
            { title: 'Reports and Insights', text: 'Access structured data on enrollment trends, session completion rates, and operational metrics.' },
          ].map((item) => (
            <div key={item.title} className="bg-brand-surface rounded-xl p-5 sm:p-6 border border-brand-border/50 hover:border-brand-yellow/10 transition-all duration-300">
              <h3 className="text-[15px] font-bold text-brand-dark mb-1.5 tracking-tight">{item.title}</h3>
              <p className="text-[13px] text-brand-body leading-[1.7]">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 sm:mt-14 max-w-md mx-auto bg-white rounded-2xl border border-brand-border p-6 sm:p-8 shadow-[0_4px_20px_-6px_rgba(0,0,0,0.04)] text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-yellow mb-3">Platform Availability</p>
          <p className="text-[18px] font-extrabold text-brand-dark tracking-tight mb-3">Coming Soon</p>
          <p className="text-[13px] text-brand-muted">Direct Desktop Access — Available Soon</p>
        </div>
      </SectionWrapper>

      {/* ── Good Fit ── */}
      <SectionWrapper background="light">
        <div className="max-w-[580px] mx-auto text-center mb-10 sm:mb-16">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">Fit</span>
          <h2 className="text-[26px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
            What Makes a{' '}
            <span className="text-brand-yellow">Strong Partner</span>
          </h2>
          <p className="mt-4 text-[15px] lg:text-[17px] text-brand-body leading-[1.75] max-w-[480px] mx-auto">
            DriveShala partners with schools that share a commitment to quality education and professional operations.
          </p>
        </div>
        <div className="max-w-2xl mx-auto">
          <ul className="space-y-3">
            {[
              'Licensed and compliant with local driving education regulations',
              'Commitment to structured, high-quality training standards',
              'Professional operational practices and student management',
              'Willingness to adopt a desktop-oriented digital management workflow',
              'Focus on learner satisfaction and safety as core priorities',
              'Interest in long-term platform partnership and ecosystem participation',
            ].map((item, i) => (
              <li key={i} className="flex gap-3 items-start text-[14px] sm:text-[15px] text-brand-body leading-[1.7] bg-white rounded-xl p-5 border border-brand-border/50">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow mt-2 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </SectionWrapper>

      {/* ── Onboarding Process ── */}
      <SectionWrapper background="white">
        <div className="max-w-[580px] mx-auto text-center mb-10 sm:mb-16">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">Process</span>
          <h2 className="text-[26px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
            Onboarding{' '}
            <span className="text-brand-yellow">Journey</span>
          </h2>
        </div>
        <div className="max-w-xl mx-auto">
          {[
            { step: '01', title: 'Express Interest', text: 'Submit your school details through the partnership application pathway.' },
            { step: '02', title: 'Application Review', text: 'The DriveShala team evaluates your school\'s credentials and operational readiness.' },
            { step: '03', title: 'Verification and Discussion', text: 'A brief conversation to align on expectations, capabilities, and partnership terms.' },
            { step: '04', title: 'Platform Access', text: 'Receive access to the DriveShala School desktop platform when available.' },
            { step: '05', title: 'Operational Activation', text: 'Set up your school profile, onboard instructors, and begin receiving student bookings.' },
          ].map((item, i, arr) => (
            <div key={item.step} className={`group relative pl-14 ${i < arr.length - 1 ? 'pb-8 sm:pb-10' : ''}`}>
              {i < arr.length - 1 && <div className="absolute left-[17px] top-10 bottom-0 w-[1px] bg-gradient-to-b from-brand-yellow/20 to-brand-border" />}
              <div className="absolute left-0 top-0 w-9 h-9 rounded-full bg-brand-dark flex items-center justify-center text-white text-[12px] font-bold group-hover:bg-brand-yellow transition-colors duration-300">{item.step}</div>
              <h3 className="text-[16px] sm:text-[17px] font-bold text-brand-dark mb-1 tracking-tight">{item.title}</h3>
              <p className="text-[14px] text-brand-body leading-[1.7]">{item.text}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* ── FAQ ── */}
      <SectionWrapper background="light">
        <div className="max-w-[680px] mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">FAQ</span>
            <h2 className="text-[26px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
              School{' '}
              <span className="text-brand-yellow">Questions</span>
            </h2>
          </div>
          <div className="space-y-2">
            {schoolFaqs.map((faq, i) => {
              const isOpen = openFaq === i
              return (
                <div key={i} className={`bg-white rounded-xl border transition-all duration-300 ${isOpen ? 'border-brand-yellow/15 shadow-[0_4px_20px_-4px_rgba(33,164,83,0.08)]' : 'border-brand-border hover:border-brand-yellow/10'}`}>
                  <button onClick={() => setOpenFaq(isOpen ? null : i)} className="w-full flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer group" aria-expanded={isOpen}>
                    <span className={`text-[14px] sm:text-[15px] font-semibold pr-4 transition-colors ${isOpen ? 'text-brand-yellow' : 'text-brand-dark group-hover:text-brand-yellow'}`}>{faq.q}</span>
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className={`flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                      <path d="M8 3V13M3 8H13" stroke={isOpen ? '#21A453' : '#6B7A99'} strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ease-out ${isOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="px-5 sm:px-6 pb-5 text-[13px] sm:text-[14px] text-brand-body leading-[1.75]">{faq.a}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </SectionWrapper>

      {/* ── Final CTA ── */}
      <section className="relative py-16 sm:py-24 lg:py-32 bg-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_110%,rgba(33,164,83,0.04),transparent)]" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[480px] mx-auto text-center">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-4">Take the Step</span>
            <h2 className="text-[28px] sm:text-[38px] lg:text-[48px] font-extrabold leading-[1.08] tracking-[-0.035em] text-brand-dark">
              Apply as a{' '}
              <span className="text-gradient">Driving School</span>
            </h2>
            <p className="mt-4 text-[15px] sm:text-[17px] text-brand-body leading-[1.75] max-w-[420px] mx-auto">
              Express interest now and position your school for priority access to the DriveShala platform.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/register-school"
                className="inline-block px-8 py-3.5 text-[14px] font-semibold text-brand-dark bg-brand-yellow rounded-xl hover:bg-[#e09a1f] transition-all duration-300 active:scale-[0.98] shadow-[0_2px_12px_-2px_rgba(245,166,35,0.4)]"
              >
                Register Your School →
              </Link>
            </div>
            <p className="mt-5 text-[12px] text-brand-muted">
              Join 100+ driving schools already on the DriveShala platform
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </PageContainer>
  )
}
