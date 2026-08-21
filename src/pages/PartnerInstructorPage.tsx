import { Link } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

import SectionWrapper from '../components/layout/SectionWrapper'
import { useState } from 'react'

const instructorFaqs = [
  { q: 'Who is eligible to become a DriveShala Instructor?', a: 'Any professional driving instructor with valid credentials, a commitment to learner safety, and a willingness to use a modern mobile platform is welcome to apply. DriveShala values professionalism, punctuality, and a genuine interest in developing competent drivers.' },
  { q: 'Do I need to be affiliated with a driving school?', a: 'No. DriveShala supports both independent instructors and those affiliated with driving schools. If you teach independently, you can apply through the Instructor track. If your school is also joining DriveShala, your profiles can be linked within the platform.' },
  { q: 'What platform will instructors use?', a: 'Instructors will use a dedicated DriveShala mobile application designed specifically for managing bookings, schedules, learner progress, and communications. The app is built for the way professional instructors work.' },
  { q: 'When will the Instructor app be available?', a: 'The DriveShala Instructor app is in its final development phase and will be available soon on both Google Play and the Apple App Store. Instructors who express interest early will be prioritized for initial access.' },
  { q: 'Can I apply before the app is available?', a: 'Yes. Expressing interest now places you in the early access queue. You will be among the first to receive the app, complete onboarding, and begin receiving bookings when the platform launches in your region.' },
  { q: 'Is there a verification process?', a: 'Yes. All instructor partners undergo a professional verification process that includes credential validation and a brief onboarding conversation. This ensures that every instructor on the platform meets the quality standards learners expect.' },
  { q: 'What kind of support does DriveShala provide?', a: 'DriveShala provides onboarding guidance, platform training, scheduling tools, and ongoing operational support. The goal is to reduce administrative friction so you can focus on teaching.' },
  { q: 'Will I be able to set my own availability?', a: 'Yes. The instructor app is designed to give you full control over your schedule. You set your available slots, accept or decline booking requests, and manage your calendar according to your preferences.' },
  { q: 'Is DriveShala available in my city?', a: 'DriveShala is launching in select cities initially and expanding progressively. Expressing interest from any location helps us plan regional rollouts. All applicants are encouraged to apply regardless of current coverage.' },
  { q: 'What happens after I express interest?', a: 'After submission, the DriveShala partnerships team reviews your details. Qualified applicants are contacted for verification and onboarding. Once the platform launches in your area, you receive access and can begin accepting bookings.' },
]

export default function PartnerInstructorPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageContainer>
      <SEOHead
        title="Become an Instructor — DriveShala | Professional Driving Instructor Partnership"
        description="Join DriveShala as a professional driving instructor. Access a dedicated mobile app for managing bookings, schedules, and learner progress. Instructor app coming soon on Google Play and App Store."
        canonical="https://driveshala.com/become-a-partner/instructor"
      />

      <Header />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(21,101,216,0.05),transparent_60%)]" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12 pt-20 sm:pt-28 lg:pt-36 pb-10 sm:pb-18 lg:pb-24">
          <div className="max-w-[640px]">
            <Link to="/become-a-partner" className="inline-flex items-center gap-2 text-[13px] font-semibold text-brand-muted hover:text-brand-dark transition-colors duration-300 mb-6 group">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="transition-transform duration-300 group-hover:-translate-x-1">
                <path d="M13 8H3M7 4L3 8L7 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              All Partnership Options
            </Link>
            <h1 className="mt-2 font-display text-[26px] sm:text-[36px] lg:text-[48px] font-extrabold leading-[1.1] tracking-[-0.035em] text-brand-dark">
              Become a DriveShala{' '}
              <span className="text-gradient">Instructor</span>
            </h1>
            <p className="mt-4 text-[14px] sm:text-[16px] lg:text-[17px] text-brand-body leading-[1.7] max-w-[480px]">
              Join a premium mobility education platform as a professional driving instructor.
              Receive bookings, manage your schedule, track learner progress, and grow your
              practice — all through a dedicated mobile experience.
            </p>
            <div className="mt-8 bg-brand-surface rounded-xl p-5 border border-brand-border/50 max-w-md">
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-brand-yellow mb-2">Platform Availability</p>
              <p className="text-[14px] text-brand-body leading-[1.7]">
                The DriveShala Instructor app will be available soon on Google Play and the Apple App Store.
                Express interest now to receive priority access.
              </p>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="mailto:support@driveshala.com?subject=Instructor%20Partnership%20Interest"
                className="btn-primary py-3.5 px-7 text-[14px] text-center"
              >
                Express Interest
              </a>
              <Link
                to="/become-a-partner/school"
                className="btn-outline py-3.5 px-7 text-[14px] text-center"
              >
                I Manage a School
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Join ── */}
      <SectionWrapper background="light">
        <div className="max-w-[580px] mx-auto text-center mb-10 sm:mb-16">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">Why Join</span>
          <h2 className="font-display text-[22px] sm:text-[30px] lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
            Why Instructors Choose{' '}
            <span className="text-brand-yellow">DriveShala</span>
          </h2>
        </div>
        <div className="max-w-3xl mx-auto">
          {[
            { title: 'Professional Digital Platform', text: 'Your entire teaching practice, organized through a single mobile interface designed for professional instructors.' },
            { title: 'Learner Discovery', text: 'Be found by motivated learners searching for qualified instructors in your area. Your profile, your reputation, your growth.' },
            { title: 'Intelligent Scheduling', text: 'Set your availability, accept bookings, and manage your calendar with precision. No phone calls, no scheduling confusion.' },
            { title: 'Structured Lesson Management', text: 'Track completed sessions, monitor learner progress, and maintain clear records of every lesson delivered.' },
            { title: 'Reputation and Trust', text: 'Build a professional reputation through consistent delivery and learner feedback within a credible, branded platform.' },
            { title: 'Mobile-First Experience', text: 'Everything you need to manage your practice, accessible from your phone. Designed for instructors who work in the field.' },
          ].map((item, i) => (
            <div key={item.title} className={`flex gap-4 sm:gap-6 py-6 sm:py-7 group ${i < 5 ? 'border-b border-brand-border' : ''}`}>
              <span className="text-[28px] sm:text-[40px] font-extrabold leading-none text-brand-dark/[0.04] select-none flex-shrink-0 tracking-tighter">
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

      {/* ── Mobile Experience ── */}
      <SectionWrapper background="white">
        <div className="max-w-[580px] mx-auto text-center mb-10 sm:mb-16">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">Product</span>
          <h2 className="font-display text-[22px] sm:text-[30px] lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
            Your Mobile{' '}
            <span className="text-brand-yellow">Platform</span>
          </h2>
          <p className="mt-4 text-[15px] lg:text-[17px] text-brand-body leading-[1.75] max-w-[480px] mx-auto">
            The DriveShala Instructor app is built to be your primary professional tool.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {[
            { title: 'Dashboard Overview', text: 'See your day at a glance — upcoming lessons, pending requests, and learner updates.' },
            { title: 'Booking Management', text: 'Accept, reschedule, or manage bookings with clear status indicators and instant confirmations.' },
            { title: 'Calendar Control', text: 'Set recurring availability, block personal time, and keep your schedule under your control.' },
            { title: 'Learner Profiles', text: 'View learner history, session notes, and progress milestones for every student.' },
            { title: 'Session Records', text: 'Log completed lessons, add notes, and maintain a professional record of every session.' },
            { title: 'Notifications', text: 'Receive timely alerts for new bookings, schedule changes, and important updates.' },
          ].map((item) => (
            <div key={item.title} className="bg-brand-surface rounded-xl p-5 sm:p-6 border border-brand-border/50 hover:border-brand-yellow/10 transition-all duration-300">
              <h3 className="text-[15px] font-bold text-brand-dark mb-1.5 tracking-tight">{item.title}</h3>
              <p className="text-[13px] text-brand-body leading-[1.7]">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 sm:mt-14 max-w-md mx-auto bg-white rounded-2xl border border-brand-border p-6 sm:p-8 shadow-[0_4px_20px_-6px_rgba(0,0,0,0.04)] text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-yellow mb-3">App Availability</p>
          <p className="text-[18px] font-extrabold text-brand-dark tracking-tight mb-3">Coming Soon</p>
          <div className="space-y-2 text-[13px] text-brand-muted">
            <p>Google Play — Available Soon</p>
            <p>Apple App Store — Available Soon</p>
          </div>
        </div>
      </SectionWrapper>

      {/* ── What We Value ── */}
      <SectionWrapper background="light">
        <div className="max-w-[580px] mx-auto text-center mb-10 sm:mb-16">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">Standards</span>
          <h2 className="font-display text-[22px] sm:text-[30px] lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
            What DriveShala{' '}
            <span className="text-brand-yellow">Values</span>
          </h2>
          <p className="mt-4 text-[15px] lg:text-[17px] text-brand-body leading-[1.75] max-w-[480px] mx-auto">
            DriveShala seeks instructors who take their profession seriously.
          </p>
        </div>
        <div className="max-w-2xl mx-auto">
          <ul className="space-y-3">
            {[
              'Professional conduct and respectful communication with every learner',
              'Valid driving credentials and compliance with local regulations',
              'Punctuality, consistency, and reliability across all scheduled sessions',
              'Genuine commitment to helping learners build confidence and competence',
              'Willingness to use a modern mobile platform for professional management',
              'Openness to feedback and continuous improvement in teaching quality',
            ].map((item, i) => (
              <li key={i} className="flex gap-3 items-start text-[14px] sm:text-[15px] text-brand-body leading-[1.7] bg-white rounded-xl p-5 border border-brand-border/50">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow mt-2 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </SectionWrapper>

      {/* ── Process ── */}
      <SectionWrapper background="white">
        <div className="max-w-[580px] mx-auto text-center mb-10 sm:mb-16">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">Process</span>
          <h2 className="font-display text-[22px] sm:text-[30px] lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
            Your Journey{' '}
            <span className="text-brand-yellow">Forward</span>
          </h2>
        </div>
        <div className="max-w-xl mx-auto">
          {[
            { step: '01', title: 'Express Interest', text: 'Submit your details through the instructor partnership pathway.' },
            { step: '02', title: 'Review and Verification', text: 'DriveShala reviews your application and verifies your credentials.' },
            { step: '03', title: 'Onboarding Conversation', text: 'A brief discussion to align expectations and prepare for activation.' },
            { step: '04', title: 'App Access', text: 'Receive access to the DriveShala Instructor app when available.' },
            { step: '05', title: 'Begin Teaching', text: 'Start receiving bookings and building your professional presence.' },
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
            <h2 className="font-display text-[22px] sm:text-[30px] lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
              Instructor{' '}
              <span className="text-brand-yellow">Questions</span>
            </h2>
          </div>
          <div className="space-y-2">
            {instructorFaqs.map((faq, i) => {
              const isOpen = openFaq === i
              return (
                <div key={i} className={`bg-white rounded-xl border transition-all duration-300 ${isOpen ? 'border-brand-yellow/15 shadow-[0_4px_20px_-4px_rgba(21,101,216,0.08)]' : 'border-brand-border hover:border-brand-yellow/10'}`}>
                  <button onClick={() => setOpenFaq(isOpen ? null : i)} className="w-full flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer group" aria-expanded={isOpen}>
                    <span className={`text-[14px] sm:text-[15px] font-semibold pr-4 transition-colors ${isOpen ? 'text-brand-yellow' : 'text-brand-dark group-hover:text-brand-yellow'}`}>{faq.q}</span>
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className={`flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                      <path d="M8 3V13M3 8H13" stroke={isOpen ? '#002366' : '#6B7A99'} strokeWidth="1.5" strokeLinecap="round" />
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
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_110%,rgba(21,101,216,0.04),transparent)]" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[480px] mx-auto text-center">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-4">Take the Step</span>
            <h2 className="font-display text-[24px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.08] tracking-[-0.035em] text-brand-dark">
              Join as an{' '}
              <span className="text-gradient">Instructor</span>
            </h2>
            <p className="mt-4 text-[15px] sm:text-[17px] text-brand-body leading-[1.75] max-w-[400px] mx-auto">
              Express interest now and be among the first to access the DriveShala Instructor platform when it launches.
            </p>
            <div className="mt-8">
              <a
                href="mailto:support@driveshala.com?subject=Instructor%20Partnership%20Interest"
                className="btn-primary py-3.5 px-8 text-[14px]"
              >
                Express Interest
              </a>
            </div>
            <p className="mt-5 text-[12px] text-brand-muted">
              Mobile App — Coming Soon on Google Play and App Store
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </PageContainer>
  )
}
