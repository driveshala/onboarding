import { Link } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

import SectionWrapper from '../components/layout/SectionWrapper'
import { useState } from 'react'

/* ── Partner FAQ Data ── */
const partnerFaqs = [
  { q: 'Who can become a DriveShala partner?', a: 'DriveShala welcomes both individual professional driving instructors and licensed driving schools. Whether you operate independently or manage a team of instructors, there is a partnership pathway designed for your situation.' },
  { q: 'Can individual instructors apply independently?', a: 'Yes. Individual instructors can apply through the dedicated Instructor partnership track. You do not need to be affiliated with a registered driving school. DriveShala values qualified, committed professionals at every scale.' },
  { q: 'Can a driving school join DriveShala?', a: 'Absolutely. Driving schools of all sizes are encouraged to apply through the Driving School partnership track. Whether you have a single location or operate across multiple branches, DriveShala is designed to support your operational needs.' },
  { q: 'Is the instructor experience available on mobile?', a: 'Yes. Instructors will use a dedicated DriveShala mobile application designed specifically for their workflow. The app will be available on both Google Play and the Apple App Store. Availability announcements will be communicated to all registered partners.' },
  { q: 'When will the instructor app be available?', a: 'The DriveShala Instructor app is in its final stages of development and will be available soon on Google Play and the Apple App Store. Partners who express interest now will be among the first to receive access.' },
  { q: 'Is the driving school product available on desktop?', a: 'Yes. Driving schools will access a dedicated desktop-oriented management platform designed for operational control, student management, and scheduling oversight. This is purpose-built for the administrative needs of school operations.' },
  { q: 'When will the school desktop platform be available?', a: 'The DriveShala School platform is being finalized and will be available soon for direct desktop access. Schools that apply early will be prioritized during the initial rollout phase.' },
  { q: 'What happens after submitting an application?', a: 'After you express interest or submit your details, the DriveShala team reviews your application. Qualified applicants will be contacted for a brief onboarding conversation, followed by verification and platform access once the product is available in your region.' },
  { q: 'Is the partner program available in all cities?', a: 'DriveShala is launching in select cities initially and expanding progressively. Expressing interest from any location helps us prioritize expansion decisions. We encourage partners from all regions to apply.' },
  { q: 'What kind of instructors is DriveShala looking for?', a: 'DriveShala seeks professional instructors who are committed to learner safety, maintain valid credentials, demonstrate punctuality and consistency, and are comfortable using a modern mobile platform to manage their schedule and student interactions.' },
  { q: 'How does DriveShala support schools?', a: 'DriveShala provides driving schools with a premium digital presence, a structured booking and scheduling system, streamlined student acquisition, and a modern desktop management environment — all designed to reduce operational friction and increase visibility.' },
  { q: 'Can I express interest before the full platform rollout?', a: 'Yes. Expressing interest early is encouraged. Early applicants receive priority consideration during regional rollout, early access to platform features, and direct communication from the DriveShala partnerships team.' },
  { q: 'Will there be a verification process?', a: 'Yes. All partners undergo a professional verification process to ensure platform quality and learner safety. This includes credential validation, professional background review, and a brief onboarding conversation with the DriveShala team.' },
  { q: 'What is the difference between instructor and school partnership?', a: 'Instructor partners are individual professionals who use the DriveShala mobile app to manage their schedule, receive bookings, and track student progress. School partners are driving school businesses that use the desktop platform to manage their entire operation, including multiple instructors, courses, and student pipelines.' },
]

export default function BecomePartnerPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageContainer>
      <SEOHead
        title="Become a Partner — DriveShala | Instructor and Driving School Partnerships"
        description="Partner with DriveShala as a professional driving instructor or a licensed driving school. Join a premium mobility education platform designed for growth, visibility, and operational excellence."
        canonical="https://driveshala.com/become-a-partner"
      />

      <Header />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(21,101,216,0.05),transparent_60%)]" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12 pt-20 sm:pt-28 lg:pt-36 pb-12 sm:pb-18 lg:pb-24">
          <div className="max-w-[680px] mx-auto text-center">
            <span className="inline-flex items-center px-3.5 py-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow bg-brand-yellow/[0.06] rounded-full border border-brand-yellow/[0.08]">
              Partnership
            </span>
            <h1 className="mt-5 font-display text-[26px] sm:text-[36px] lg:text-[48px] font-extrabold leading-[1.1] tracking-[-0.035em] text-brand-dark">
              Grow with{' '}
              <span className="text-gradient">DriveShala</span>
            </h1>
            <p className="mt-4 text-[14px] sm:text-[16px] lg:text-[17px] text-brand-body leading-[1.7] max-w-[480px] mx-auto">
              DriveShala partners with professional driving instructors and licensed driving schools
              to build a premium mobility education ecosystem. Whether you teach independently or
              manage a school, there is a place for you here.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <Link
                to="/become-a-partner/instructor"
                className="btn-primary py-3.5 px-7 text-[14px] text-center"
              >
                Become an Instructor
              </Link>
              <Link
                to="/become-a-partner/school"
                className="btn-outline py-3.5 px-7 text-[14px] text-center"
              >
                Apply as a Driving School
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Partnership Overview ── */}
      <SectionWrapper background="light">
        <div className="max-w-[680px] mx-auto text-center mb-10 sm:mb-16">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">
            The Ecosystem
          </span>
          <h2 className="font-display text-[22px] sm:text-[30px] lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
            What Partnership{' '}
            <span className="text-brand-yellow">Means</span>
          </h2>
          <p className="mt-4 text-[15px] lg:text-[17px] text-brand-body leading-[1.75] max-w-[520px] mx-auto">
            DriveShala is building a structured digital ecosystem where learners, instructors,
            and driving schools operate with clarity, efficiency, and mutual trust.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-brand-border rounded-xl sm:rounded-2xl overflow-hidden border border-brand-border max-w-4xl mx-auto">
          {[
            { num: '01', title: 'Structured Platform', text: 'A technology-led system for managing bookings, schedules, and learner progress with clarity and consistency.' },
            { num: '02', title: 'Role-Specific Products', text: 'Instructors receive a dedicated mobile app. Schools receive a dedicated desktop platform. Each experience is purpose-built.' },
            { num: '03', title: 'Long-Term Growth', text: 'Partnership with DriveShala means ongoing visibility, operational support, and access to a growing network of learners.' },
          ].map((item) => (
            <div key={item.num} className="bg-white p-5 sm:p-8 lg:p-10 group">
              <span className="text-[10px] font-bold tracking-[0.14em] text-brand-yellow/25 uppercase mb-5 block">{item.num}</span>
              <h3 className="text-[17px] sm:text-[19px] font-bold text-brand-dark mb-2 tracking-tight">{item.title}</h3>
              <div className="w-8 h-[2px] bg-brand-yellow mb-4 group-hover:w-14 transition-all duration-500" />
              <p className="text-[14px] sm:text-[15px] text-brand-body leading-[1.7]">{item.text}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* ── Partnership Pathways ── */}
      <SectionWrapper background="white">
        <div className="max-w-[580px] mx-auto text-center mb-10 sm:mb-16">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">
            Choose Your Path
          </span>
          <h2 className="font-display text-[22px] sm:text-[30px] lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
            Two Ways to{' '}
            <span className="text-brand-yellow">Partner</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {/* Instructor Pathway */}
          <div className="relative bg-white rounded-2xl border border-brand-border p-5 sm:p-8 lg:p-10 hover:border-brand-yellow/15 transition-all duration-200 overflow-hidden" style={{ boxShadow: 'var(--shadow-sm)' }}>
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-yellow to-brand-yellow/50" />
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-yellow/30 block mb-5">For Instructors</span>
            <h3 className="text-[22px] sm:text-[26px] font-extrabold text-brand-dark tracking-tight mb-3">Become an Instructor</h3>
            <div className="w-10 h-[2px] bg-brand-yellow rounded-full mb-5" />
            <p className="text-[15px] text-brand-body leading-[1.75] mb-4">
              Join DriveShala as a professional driving instructor. Receive bookings, manage your
              schedule, and build your reputation through a dedicated mobile platform designed
              for the way you work.
            </p>
            <div className="bg-brand-surface rounded-xl p-4 mb-6 border border-brand-border/50">
              <p className="text-[12px] font-semibold text-brand-dark mb-1.5">Platform Experience</p>
              <p className="text-[13px] text-brand-muted leading-[1.6]">
                Dedicated mobile application — available soon on Google Play and the Apple App Store.
              </p>
            </div>
            <Link
              to="/become-a-partner/instructor"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-brand-yellow hover:text-brand-yellow-dark transition-colors duration-300 group"
            >
              Learn More
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>

          {/* School Pathway */}
          <div className="relative bg-white rounded-2xl border border-brand-border p-5 sm:p-8 lg:p-10 hover:border-brand-yellow/15 transition-all duration-200 overflow-hidden" style={{ boxShadow: 'var(--shadow-sm)' }}>
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-yellow to-brand-yellow/50" />
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-yellow/30 block mb-5">For Schools</span>
            <h3 className="text-[22px] sm:text-[26px] font-extrabold text-brand-dark tracking-tight mb-3">Apply as a Driving School</h3>
            <div className="w-10 h-[2px] bg-brand-yellow rounded-full mb-5" />
            <p className="text-[15px] text-brand-body leading-[1.75] mb-4">
              Bring your driving school onto a modern digital platform. Manage instructors, courses,
              bookings, and student pipelines through a comprehensive desktop experience built for
              operational leadership.
            </p>
            <div className="bg-brand-surface rounded-xl p-4 mb-6 border border-brand-border/50">
              <p className="text-[12px] font-semibold text-brand-dark mb-1.5">Platform Experience</p>
              <p className="text-[13px] text-brand-muted leading-[1.6]">
                Dedicated desktop management platform — available soon for direct desktop access.
              </p>
            </div>
            <Link
              to="/become-a-partner/school"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-brand-yellow hover:text-brand-yellow/80 transition-colors duration-300 group"
            >
              Learn More
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Why Partner ── */}
      <SectionWrapper background="light">
        <div className="max-w-[580px] mx-auto text-center mb-10 sm:mb-16">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">Value</span>
          <h2 className="font-display text-[22px] sm:text-[30px] lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
            Why Partner with{' '}
            <span className="text-brand-yellow">DriveShala</span>
          </h2>
        </div>
        <div className="max-w-3xl mx-auto">
          {[
            { title: 'Premium Digital Presence', text: 'Your profile is presented to learners through a branded, high-quality interface that communicates professionalism and trustworthiness.' },
            { title: 'Structured Booking Ecosystem', text: 'Receive bookings through a modern scheduling system designed for transparency, efficiency, and learner satisfaction.' },
            { title: 'Technology-Led Growth', text: 'Leverage a platform built with modern technology to increase your visibility, manage operations cleanly, and scale sustainably.' },
            { title: 'Role-Specific Product Design', text: 'Instructors receive a mobile-first experience. Schools receive a desktop-oriented management platform. Each product is purpose-built for its audience.' },
            { title: 'Organized Lesson Management', text: 'Track sessions, monitor progress, and maintain operational clarity through structured tools designed to reduce friction and increase consistency.' },
            { title: 'Long-Term Partnership Value', text: 'DriveShala is designed for sustained partnership. As the platform grows, partners benefit from increased learner traffic, improved tooling, and expanded regional reach.' },
          ].map((item, i) => (
            <div key={item.title} className={`flex gap-4 sm:gap-6 py-6 sm:py-7 group border-l-2 border-transparent hover:border-brand-yellow pl-4 transition-all duration-200 ${i < 5 ? 'border-b border-brand-border' : ''}`}>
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

      {/* ── Benefits: Instructors ── */}
      <SectionWrapper background="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start max-w-5xl mx-auto">
          <div className="lg:sticky lg:top-36">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">For Instructors</span>
            <h2 className="text-[26px] sm:text-[32px] lg:text-[38px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
              Built for{' '}
              <span className="text-brand-yellow">Professionals</span>
            </h2>
            <p className="mt-4 text-[15px] text-brand-body leading-[1.75] max-w-[400px]">
              The DriveShala Instructor experience is designed to support professionals
              who take driving education seriously.
            </p>
            <div className="mt-6 h-[3px] w-16 bg-gradient-to-r from-brand-yellow to-brand-yellow rounded-full" />
          </div>
          <div className="space-y-4">
            {[
              { title: 'Structured Digital Platform', text: 'Manage your entire teaching practice through a single, organized mobile interface.' },
              { title: 'Clearer Learner Visibility', text: 'Be discovered by learners searching for qualified instructors in their area.' },
              { title: 'Scheduling Support', text: 'Accept bookings, manage availability, and stay organized with intelligent scheduling.' },
              { title: 'Professional Presence', text: 'Your profile is presented with the quality and seriousness that matches your expertise.' },
              { title: 'Organized Workflow', text: 'Track sessions, view learner progress, and manage your daily schedule without friction.' },
              { title: 'Mobile-First Experience', text: 'A dedicated mobile app available soon on Google Play and the Apple App Store.' },
            ].map((item) => (
              <div key={item.title} className="bg-brand-surface rounded-xl p-5 sm:p-6 border border-brand-border/50 group hover:border-brand-yellow/10 transition-all duration-300">
                <h3 className="text-[15px] sm:text-[16px] font-bold text-brand-dark mb-1.5 tracking-tight">{item.title}</h3>
                <p className="text-[13px] sm:text-[14px] text-brand-body leading-[1.7]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ── Benefits: Schools ── */}
      <SectionWrapper background="light">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start max-w-5xl mx-auto">
          <div className="lg:sticky lg:top-36 lg:order-2">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">For Schools</span>
            <h2 className="text-[26px] sm:text-[32px] lg:text-[38px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
              Built for{' '}
              <span className="text-brand-yellow">Operations</span>
            </h2>
            <p className="mt-4 text-[15px] text-brand-body leading-[1.75] max-w-[400px]">
              The DriveShala School platform is designed for driving schools that want modern,
              structured, and scalable digital operations.
            </p>
            <div className="mt-6 h-[3px] w-16 bg-gradient-to-r from-brand-yellow to-brand-yellow rounded-full" />
          </div>
          <div className="space-y-4 lg:order-1">
            {[
              { title: 'Premium Online Presence', text: 'Your school is presented to learners through a professional, branded digital listing.' },
              { title: 'Streamlined Student Acquisition', text: 'Receive student inquiries and bookings through a structured, conversion-optimized flow.' },
              { title: 'Structured Booking Flow', text: 'Manage course enrollments, instructor assignments, and lesson schedules from one place.' },
              { title: 'Operational Clarity', text: 'Monitor instructor performance, track student progress, and maintain clear operational oversight.' },
              { title: 'Scalable Digital Workflow', text: 'Whether you have five students or five hundred, the platform scales with your operations.' },
              { title: 'Desktop Management Platform', text: 'A dedicated desktop experience available soon for direct desktop access.' },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-5 sm:p-6 border border-brand-border/50 group hover:border-brand-yellow/10 transition-all duration-300">
                <h3 className="text-[15px] sm:text-[16px] font-bold text-brand-dark mb-1.5 tracking-tight">{item.title}</h3>
                <p className="text-[13px] sm:text-[14px] text-brand-body leading-[1.7]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ── Eligibility ── */}
      <SectionWrapper background="white">
        <div className="max-w-[580px] mx-auto text-center mb-10 sm:mb-16">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">Expectations</span>
          <h2 className="text-[26px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
            Who Should{' '}
            <span className="text-brand-yellow">Apply</span>
          </h2>
          <p className="mt-4 text-[15px] lg:text-[17px] text-brand-body leading-[1.75] max-w-[480px] mx-auto">
            DriveShala maintains high standards to ensure every learner receives a quality experience.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 max-w-4xl mx-auto">
          <div className="bg-brand-surface rounded-2xl p-7 sm:p-9 border border-brand-border">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-yellow mb-5">Instructors</p>
            <ul className="space-y-3">
              {[
                'Commitment to professional conduct and learner safety',
                'Valid driving credentials and certifications',
                'Punctuality and consistency in lesson delivery',
                'Willingness to adopt a modern mobile platform',
                'Genuine interest in learner development',
              ].map((item, i) => (
                <li key={i} className="flex gap-3 items-start text-[14px] sm:text-[15px] text-brand-body leading-[1.7]">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow mt-2 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-brand-surface rounded-2xl p-7 sm:p-9 border border-brand-border">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-yellow mb-5">Driving Schools</p>
            <ul className="space-y-3">
              {[
                'Commitment to quality training standards',
                'Structured and professional operations',
                'Valid licensing and regulatory compliance',
                'Readiness to adopt a desktop-oriented digital workflow',
                'Focus on long-term learner satisfaction',
              ].map((item, i) => (
                <li key={i} className="flex gap-3 items-start text-[14px] sm:text-[15px] text-brand-body leading-[1.7]">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow mt-2 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Partnership Process ── */}
      <SectionWrapper background="light">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-start max-w-5xl mx-auto">
          <div className="lg:sticky lg:top-36">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">Process</span>
            <h2 className="text-[26px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
              How It{' '}
              <span className="text-brand-yellow">Works</span>
            </h2>
            <p className="mt-4 text-[15px] text-brand-body leading-[1.75] max-w-[400px]">
              A clear and structured onboarding journey from application to activation.
            </p>
            <div className="mt-6 h-[3px] w-16 bg-gradient-to-r from-brand-yellow to-brand-yellow rounded-full" />
          </div>
          <div>
            {[
              { step: '01', title: 'Choose Your Path', text: 'Select the partnership track that matches your role — Instructor or Driving School.' },
              { step: '02', title: 'Express Interest', text: 'Submit your details through the appropriate application pathway.' },
              { step: '03', title: 'Application Review', text: 'The DriveShala team reviews your application and evaluates fit.' },
              { step: '04', title: 'Verification and Onboarding', text: 'Qualified applicants undergo verification and a brief onboarding discussion.' },
              { step: '05', title: 'Platform Access', text: 'Receive access to your dedicated product experience when available in your region.' },
              { step: '06', title: 'Activation and Growth', text: 'Begin receiving bookings, managing operations, and growing your presence on the platform.' },
            ].map((item, i, arr) => (
              <div key={item.step} className={`group relative pl-14 sm:pl-16 ${i < arr.length - 1 ? 'pb-8 sm:pb-10' : ''}`}>
                {i < arr.length - 1 && (
                  <div className="absolute left-[17px] sm:left-[19px] top-10 bottom-0 w-[1px] bg-gradient-to-b from-brand-yellow/20 to-brand-border" />
                )}
                <div className="absolute left-0 top-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-dark flex items-center justify-center text-white text-[12px] sm:text-[13px] font-bold group-hover:bg-brand-yellow transition-colors duration-300">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-[17px] sm:text-[18px] font-bold text-brand-dark mb-1.5 tracking-tight">{item.title}</h3>
                  <p className="text-[14px] sm:text-[15px] text-brand-body leading-[1.7]">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ── Product Availability ── */}
      <SectionWrapper background="white">
        <div className="max-w-[580px] mx-auto text-center mb-10 sm:mb-16">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">Availability</span>
          <h2 className="text-[26px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
            Platform{' '}
            <span className="text-brand-yellow">Roadmap</span>
          </h2>
          <p className="mt-4 text-[15px] lg:text-[17px] text-brand-body leading-[1.75] max-w-[480px] mx-auto">
            Both partner products are in final development. Here is where they will be available.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl border border-brand-border p-7 sm:p-8 shadow-[0_4px_20px_-6px_rgba(0,0,0,0.04)]">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-yellow mb-4">Instructor App</p>
            <p className="text-[18px] sm:text-[20px] font-extrabold text-brand-dark tracking-tight mb-3">Mobile Application</p>
            <div className="w-8 h-[2px] bg-brand-yellow rounded-full mb-4" />
            <p className="text-[14px] text-brand-body leading-[1.7] mb-4">
              A dedicated mobile experience for professional driving instructors.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow" />
                <span className="text-[13px] text-brand-muted">Google Play — Coming Soon</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow" />
                <span className="text-[13px] text-brand-muted">Apple App Store — Coming Soon</span>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-brand-border p-7 sm:p-8 shadow-[0_4px_20px_-6px_rgba(0,0,0,0.04)]">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-yellow mb-4">School Platform</p>
            <p className="text-[18px] sm:text-[20px] font-extrabold text-brand-dark tracking-tight mb-3">Desktop Application</p>
            <div className="w-8 h-[2px] bg-brand-yellow rounded-full mb-4" />
            <p className="text-[14px] text-brand-body leading-[1.7] mb-4">
              A comprehensive desktop management platform for driving school operations.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow" />
                <span className="text-[13px] text-brand-muted">Direct Desktop Access — Coming Soon</span>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Trust / Quality ── */}
      <SectionWrapper background="light">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white rounded-2xl sm:rounded-3xl p-7 sm:p-10 lg:p-14 border border-brand-border overflow-hidden">
            <div className="absolute top-0 right-0 w-40 sm:w-64 h-40 sm:h-64 bg-brand-yellow/[0.02] rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10 max-w-lg">
              <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-4">Commitment</span>
              <h2 className="text-[24px] sm:text-[30px] lg:text-[36px] font-extrabold leading-[1.15] tracking-[-0.025em] text-brand-dark mb-4">
                Quality is{' '}
                <span className="text-brand-yellow">Non-Negotiable</span>
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.75] mb-5">
                DriveShala exists to raise the standard of driving education. Every partner plays a
                direct role in delivering that standard. Our commitment to product quality, partner
                support, and learner satisfaction defines everything we build.
              </p>
              <ul className="space-y-2.5">
                {[
                  'Premium learner experience across every interaction',
                  'Thoughtful onboarding for every new partner',
                  'Clear operational structure with minimal friction',
                  'Technology-driven workflow built for professionals',
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 items-start text-[14px] text-brand-body leading-[1.7]">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Partner FAQ ── */}
      <SectionWrapper background="white">
        <div className="max-w-[680px] mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">FAQ</span>
            <h2 className="text-[26px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
              Partner{' '}
              <span className="text-brand-yellow">Questions</span>
            </h2>
          </div>
          <div className="space-y-2">
            {partnerFaqs.map((faq, i) => {
              const isOpen = openFaq === i
              return (
                <div key={i} className={`bg-white rounded-xl border transition-all duration-300 ${isOpen ? 'border-brand-yellow/15 shadow-[0_4px_20px_-4px_rgba(21,101,216,0.08)]' : 'border-brand-border hover:border-brand-yellow/10'}`}>
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className={`text-[14px] sm:text-[15px] font-semibold pr-4 transition-colors duration-200 ${isOpen ? 'text-brand-yellow' : 'text-brand-dark group-hover:text-brand-yellow'}`}>
                      {faq.q}
                    </span>
                    <span className="flex-shrink-0">
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className={`transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                        <path d="M8 3V13M3 8H13" stroke={isOpen ? '#002366' : '#6B7A99'} strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <div className={`accordion-grid ${isOpen ? 'open' : ''}`}>
                    <div className="accordion-inner">
                      <div className="px-5 sm:px-6 pb-5 text-[13px] sm:text-[14px] text-brand-body leading-[1.75]">{faq.a}</div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </SectionWrapper>

      {/* ── Final CTA ── */}
      <section className="relative py-14 sm:py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-dark to-[#0a1628]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_110%,rgba(21,101,216,0.15),transparent)]" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-[520px] mx-auto text-center">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-4">Get Started</span>
            <h2 className="font-display text-[24px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
              Ready to{' '}
              <span className="text-gradient">Partner?</span>
            </h2>
            <p className="mt-4 text-[14px] sm:text-[16px] text-white/50 leading-[1.75] max-w-[440px] mx-auto">
              Choose your path and take the first step toward a premium partnership.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <Link to="/become-a-partner/instructor" className="btn-primary py-3.5 px-7 text-[14px] text-center">
                Become an Instructor
              </Link>
              <Link to="/become-a-partner/school" className="px-7 py-3.5 text-[14px] font-semibold text-white bg-white/10 border border-white/15 rounded-xl hover:bg-white/15 transition-all duration-200 active:scale-[0.98] text-center">
                Apply as a Driving School
              </Link>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-[12px] text-white/35">
              <span>Instructor App — Mobile, Coming Soon</span>
              <span className="hidden sm:block w-px h-3 bg-white/15" />
              <span>School Platform — Desktop, Coming Soon</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </PageContainer>
  )
}
