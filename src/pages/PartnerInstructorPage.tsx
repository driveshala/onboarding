import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

const instructorFaqs = [
  { q: 'Who is eligible?', a: 'Any certified driving instructor with valid commercial driving credentials and a clean driving record. We welcome both independent instructors and those affiliated with existing schools.' },
  { q: 'Do I need to be with a school?', a: 'No. DriveShala supports independent instructors and school-affiliated trainers. If your school is already on DriveShala, your profile can be linked.' },
  { q: 'What tools do instructors get?', a: 'A dedicated mobile app for managing lesson schedules, tracking student progress, route checklists, and submitting session verifications.' },
  { q: 'How does onboarding work?', a: 'Submit your interest, our team verifies your commercial driving badge, then you complete a brief orientation on platform standards.' },
  { q: 'Can I set my own hours?', a: 'Yes. Full autonomy over your calendar — set teaching slots, accept or reschedule lessons, and take time off as needed.' },
  { q: 'How do payouts work?', a: 'Transparent compensation with direct bank payouts for completed sessions. No delays, no cash handling.' },
]

export default function PartnerInstructorPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageContainer>
      <SEOHead
        title="Become an Instructor — DriveShala"
        description="Join DriveShala as a certified driving instructor. Mobile app for managing schedules, student progress, and transparent earnings."
        canonical="https://driveshala.com/become-a-partner/instructor"
      />
      <Header />

      {/* Hero */}
      <section className="bg-[#0A0D14] text-white">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10 pt-28 sm:pt-36 lg:pt-44 pb-16 sm:pb-24">
          <div className="max-w-[600px]">
            <Link to="/become-a-partner" className="inline-flex items-center gap-2 text-[13px] text-white/40 hover:text-white transition-colors mb-6">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M13 8H3M7 4L3 8L7 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Back to partnerships
            </Link>

            <h1 className="text-[32px] sm:text-[44px] lg:text-[52px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
              Teach driving with DriveShala
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] text-white/50 leading-[1.7] max-w-[480px]">
              Receive steady student bookings, manage lessons from your phone, and get paid directly to your bank account.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="mailto:support@driveshala.com?subject=Instructor%20Application" className="px-7 py-3.5 text-[14px] font-semibold text-[#0A0D14] bg-[#FFD000] rounded-xl hover:bg-[#E5BC00] transition-colors">
                Apply as instructor
              </a>
              <Link to="/become-a-partner/school" className="px-5 py-3.5 text-[14px] font-medium text-white/50 hover:text-white transition-colors">
                I manage a school →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">
          <div className="max-w-[480px] mb-10">
            <h2 className="text-[26px] sm:text-[34px] font-extrabold tracking-[-0.025em] text-[#0A0D14]">
              Why instructors choose DriveShala
            </h2>
          </div>

          <div className="max-w-3xl space-y-3">
            {[
              { title: 'Qualified learners', text: 'Students who have cleared their Learner License and are ready for practical road training.' },
              { title: 'Flexible schedule', text: 'Choose your teaching days, preferred slots, and operating area. Full calendar control.' },
              { title: 'Mobile workflow', text: 'View upcoming slots, track session progress, and submit lesson verification — zero paperwork.' },
              { title: 'Direct payouts', text: 'Every session is logged digitally. Weekly bank payouts with itemized statements.' },
              { title: 'Build your reputation', text: 'Earn verified student ratings and badges that establish you as a certified professional trainer.' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-5 rounded-xl border border-slate-100">
                <span className="text-[14px] font-semibold text-brand-muted pt-0.5 flex-shrink-0 w-6 text-right">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold text-[#0A0D14] mb-0.5">{item.title}</h3>
                  <p className="text-[14px] text-brand-body leading-[1.65]">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile tools */}
      <section className="py-16 sm:py-24 bg-[#F9FAFB]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">
          <div className="max-w-[480px] mb-10">
            <h2 className="text-[26px] sm:text-[34px] font-extrabold tracking-[-0.025em] text-[#0A0D14]">
              Mobile-first tools
            </h2>
            <p className="mt-3 text-[15px] text-brand-body">Designed for in-vehicle use with quick taps and clear visibility.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-border rounded-2xl overflow-hidden border border-brand-border max-w-4xl">
            {[
              { title: 'Daily roster', text: 'See your day at a glance — student names, pickup locations, and vehicle assignments.' },
              { title: 'Curriculum log', text: 'Mark off maneuvers: reverse parking, highway driving, hill starts, emergency braking.' },
              { title: 'Progress tracking', text: 'Monitor student confidence metrics and readiness for the RTO practical test.' },
              { title: 'Chat and directions', text: 'Direct messaging with learners and built-in navigation to meeting points.' },
              { title: 'Earnings dashboard', text: 'Track session credits, approved hours, and bank transfer receipts.' },
              { title: 'Offline sync', text: 'Continue logging sessions even in low-connectivity zones. Syncs automatically.' },
            ].map((card, idx) => (
              <div key={idx} className="bg-white p-6">
                <h3 className="text-[15px] font-semibold text-[#0A0D14] mb-1">{card.title}</h3>
                <p className="text-[13px] text-brand-body leading-[1.65]">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[680px] mx-auto px-5 sm:px-6">
          <h2 className="text-[26px] sm:text-[34px] font-extrabold tracking-[-0.025em] text-[#0A0D14] mb-8">
            Common questions
          </h2>
          <div className="space-y-1">
            {instructorFaqs.map((faq, i) => {
              const isOpen = openFaq === i
              return (
                <div key={i} className={`rounded-lg transition-colors ${isOpen ? 'bg-[#F9FAFB]' : ''}`}>
                  <button onClick={() => setOpenFaq(isOpen ? null : i)} className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer" aria-expanded={isOpen}>
                    <span className={`text-[15px] font-medium pr-4 ${isOpen ? 'font-semibold' : ''} text-[#0A0D14]`}>{faq.q}</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={`flex-shrink-0 transition-transform duration-200 text-brand-muted ${isOpen ? 'rotate-180' : ''}`}>
                      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <div className={`overflow-hidden transition-all duration-250 ease-out ${isOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="px-5 pb-4 text-[14px] text-brand-body leading-[1.75]">{faq.a}</div>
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
          <div className="max-w-[440px] mx-auto">
            <h2 className="text-[28px] sm:text-[36px] font-extrabold text-white mb-4">
              Start teaching with DriveShala
            </h2>
            <p className="text-[15px] text-white/45 mb-8">
              Join our network of verified driving instructors.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="mailto:support@driveshala.com?subject=Instructor%20Application" className="w-full sm:w-auto px-7 py-3.5 text-[14px] font-semibold text-[#0A0D14] bg-[#FFD000] rounded-xl hover:bg-[#E5BC00] transition-colors">
                Apply as instructor
              </a>
              <Link to="/become-a-partner/school" className="w-full sm:w-auto px-6 py-3.5 text-[14px] font-medium text-white/60 border border-white/12 rounded-xl hover:text-white transition-colors text-center">
                Register a school
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </PageContainer>
  )
}
