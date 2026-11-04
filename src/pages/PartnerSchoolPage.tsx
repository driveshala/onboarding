import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import SectionWrapper from '../components/layout/SectionWrapper'

const schoolFaqs = [
  { q: 'What types of driving schools can partner?', a: 'Government-licensed Motor Training Schools of all sizes — from single-branch establishments to multi-city academies. The platform scales with your fleet and student roster.' },
  { q: 'How does portal access work?', a: 'After you register at school.driveshala.com, our team verifies your RTO license. Upon approval, your portal is activated with full access to student admissions, scheduling, and the document compliance vault.' },
  { q: 'What is the 30-day free trial?', a: 'Every registered school gets 30 days of unrestricted access to automated Document Renewal Reminders. Upload fitness certificates, insurance, PUC, LL/DL, and permit renewals. WhatsApp alerts are sent automatically.' },
  { q: 'What documents does the vault track?', a: 'Learner Licenses (LL), Driving Licenses (DL), Vehicle Insurance, Fitness Certificates, PUC, and commercial Permit Renewals. Each with automated WhatsApp reminders before expiry.' },
  { q: 'How does student acquisition work?', a: 'DriveShala lists your school to learners searching in your city or pin code. Qualified student enquiries are routed directly to your portal.' },
  { q: 'Can I manage multiple vehicles and instructors?', a: 'Yes. Assign instructors to training vehicles, configure lesson timetables, track completion rates, and verify Form 5 compliance — all from the portal.' },
  { q: 'Is software installation required?', a: 'No. The portal is cloud-native and works in any modern browser. Manage operations from your desktop, laptop, or tablet.' },
  { q: 'What happens after registration?', a: 'Our team reviews your RTO registration and contacts you within 24 hours. Once verified, your portal and 30-day free trial are activated immediately.' },
]

export default function PartnerSchoolPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageContainer>
      <SEOHead
        title="Partner as a Driving School — DriveShala"
        description="Modern cloud portal for motor training schools. Student admissions, Form 5 tracking, instructor scheduling, and automated WhatsApp document renewal reminders with a 30-day free trial."
        canonical="https://driveshala.com/become-a-partner/school"
      />
      <Header />

      {/* Hero */}
      <section className="bg-[#0A0D14] text-white">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10 pt-28 sm:pt-36 lg:pt-44 pb-16 sm:pb-24">
          <div className="max-w-[640px]">
            <Link to="/become-a-partner" className="inline-flex items-center gap-2 text-[13px] text-white/40 hover:text-white transition-colors mb-6">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M13 8H3M7 4L3 8L7 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Back to partnerships
            </Link>

            <h1 className="text-[32px] sm:text-[44px] lg:text-[52px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
              Cloud portal for driving schools
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] text-white/50 leading-[1.7] max-w-[520px]">
              Manage admissions, schedule instructors, track Form 5 compliance, and automate document renewal reminders — all from one dashboard.
            </p>

            <div className="mt-6 p-5 rounded-xl bg-white/[0.04] border border-white/8 max-w-lg">
              <h4 className="text-[13px] font-semibold text-white mb-1">30-day free trial included</h4>
              <p className="text-[13px] text-white/45">Automated WhatsApp renewal alerts for LL, DL, Fitness, Insurance, PUC, and Permit documents. No card required.</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="https://school.driveshala.com" target="_blank" rel="noopener noreferrer" className="px-7 py-3.5 text-[14px] font-semibold text-[#0A0D14] bg-[#FFD000] rounded-xl hover:bg-[#E5BC00] transition-colors">
                Register your school
              </a>
              <a href="#capabilities" className="px-5 py-3.5 text-[14px] font-medium text-white/50 hover:text-white transition-colors">
                See features ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">
          <div className="max-w-[480px] mb-12">
            <h2 className="text-[26px] sm:text-[34px] font-extrabold tracking-[-0.025em] text-[#0A0D14]">
              Portal capabilities
            </h2>
            <p className="mt-3 text-[15px] text-brand-body">
              Replace paper logbooks and missed deadlines with an integrated cloud platform built for Indian motor training schools.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-border rounded-2xl overflow-hidden border border-brand-border">
            {[
              { title: 'Student admissions', desc: 'Manage registrations from enquiry through enrollment. Track attendance, practical hours, and Form 5 readiness.' },
              { title: 'Compliance vault', desc: 'Upload and track LL, DL, Fitness, Insurance, PUC, and Permit Renewal documents with automated expiry monitoring.' },
              { title: 'WhatsApp alerts', desc: 'Automated expiry warnings sent to students and fleet managers at 30, 15, and 3-day intervals. 30-day free trial.' },
              { title: 'Fees and payments', desc: 'Record deposits, pending balances, and digital payment confirmations with instant candidate receipts.' },
              { title: 'Fleet scheduling', desc: 'Assign dual-control vehicles and instructors to session slots. Eliminate double bookings and idle hours.' },
              { title: 'RTO audit readiness', desc: 'Digital Form 5 registers and compliance documentation for instant RTO inspections. Always audit-ready.' },
            ].map((f, i) => (
              <div key={i} className="bg-white p-6 sm:p-8">
                <h3 className="text-[16px] font-semibold text-[#0A0D14] mb-1.5">{f.title}</h3>
                <p className="text-[14px] text-brand-body leading-[1.65]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Document categories */}
      <section className="py-16 sm:py-24 bg-[#F9FAFB]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">
          <div className="max-w-[480px] mb-10">
            <h2 className="text-[26px] sm:text-[34px] font-extrabold tracking-[-0.025em] text-[#0A0D14]">
              Document categories
            </h2>
            <p className="mt-3 text-[15px] text-brand-body">
              Upload once. Set expiry dates. DriveShala monitors every timeline and sends WhatsApp alerts automatically.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { name: 'Learner License', tag: 'Candidate' },
              { name: 'Driving License', tag: 'Instructor / Student' },
              { name: 'Vehicle Fitness', tag: 'Fleet' },
              { name: 'Vehicle Insurance', tag: 'Fleet' },
              { name: 'PUC', tag: 'Fleet' },
              { name: 'Permit Renewal', tag: 'Commercial' },
            ].map((doc, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-white border border-slate-200 text-center">
                <div className="text-[10px] font-medium text-brand-muted uppercase tracking-wide mb-1.5">{doc.tag}</div>
                <div className="text-[14px] font-semibold text-[#0A0D14]">{doc.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Onboarding steps */}
      <SectionWrapper background="white">
        <div className="max-w-[480px] mb-10">
          <h2 className="text-[26px] sm:text-[34px] font-extrabold tracking-[-0.025em] text-[#0A0D14]">
            How onboarding works
          </h2>
        </div>

        <div className="max-w-3xl">
          {[
            { step: '01', title: 'Submit school details', text: 'Complete the registration form with your school name, RTO license, fleet count, and contact number.' },
            { step: '02', title: 'Verification', text: 'Our operations team verifies your credentials. Account shows Pending until approved.' },
            { step: '03', title: 'Portal access and free trial', text: 'Upon approval, your portal is unlocked with 30 days of free document renewal reminders.' },
            { step: '04', title: 'Start managing', text: 'Upload documents, set reminders, assign instructors, and receive qualified student enquiries.' },
          ].map((item, i, arr) => (
            <div key={item.step} className={`relative pl-14 ${i < arr.length - 1 ? 'pb-8' : ''}`}>
              {i < arr.length - 1 && <div className="absolute left-[19px] top-10 bottom-0 w-px bg-slate-200" />}
              <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-[#0A0D14] text-white flex items-center justify-center text-[13px] font-semibold">
                {item.step}
              </div>
              <h3 className="text-[16px] font-semibold text-[#0A0D14] mb-1">{item.title}</h3>
              <p className="text-[14px] text-brand-body leading-[1.7]">{item.text}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* FAQ */}
      <section className="py-16 sm:py-24 bg-[#F9FAFB]">
        <div className="max-w-[680px] mx-auto px-5 sm:px-6">
          <h2 className="text-[26px] sm:text-[34px] font-extrabold tracking-[-0.025em] text-[#0A0D14] mb-8">
            Common questions
          </h2>
          <div className="space-y-1">
            {schoolFaqs.map((faq, i) => {
              const isOpen = openFaq === i
              return (
                <div key={i} className={`rounded-lg transition-colors ${isOpen ? 'bg-white' : ''}`}>
                  <button onClick={() => setOpenFaq(isOpen ? null : i)} className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer" aria-expanded={isOpen}>
                    <span className={`text-[15px] font-medium pr-4 ${isOpen ? 'text-[#0A0D14] font-semibold' : 'text-[#0A0D14]'}`}>{faq.q}</span>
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
          <div className="max-w-[480px] mx-auto">
            <h2 className="text-[28px] sm:text-[36px] font-extrabold text-white mb-4">
              Ready to get started?
            </h2>
            <p className="text-[15px] text-white/45 mb-8">
              Register now and get 30 days of free document renewal reminders.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="https://school.driveshala.com" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-7 py-3.5 text-[14px] font-semibold text-[#0A0D14] bg-[#FFD000] rounded-xl hover:bg-[#E5BC00] transition-colors text-center">
                Register driving school
              </a>
              <a href="mailto:support@driveshala.com?subject=School%20Partnership" className="w-full sm:w-auto px-6 py-3.5 text-[14px] font-medium text-white/60 border border-white/12 rounded-xl hover:text-white hover:border-white/25 transition-colors text-center">
                Contact partnerships
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </PageContainer>
  )
}
