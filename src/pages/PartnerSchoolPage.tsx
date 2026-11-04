import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import SectionWrapper from '../components/layout/SectionWrapper'

const schoolFaqs = [
  {
    q: 'What types of driving schools can partner with DriveShala?',
    a: 'DriveShala is built for government-licensed Motor Training Schools of all sizes — from single-branch family establishments to multi-city driving academies. The platform scales with your vehicle fleet, instructors, and student roster without administrative friction.',
  },
  {
    q: 'How does the School Portal access work?',
    a: 'Once you submit your school registration via DriveShala, our operations team verifies your school licensing and credentials. Upon quick administrative approval, your desktop portal is immediately activated, giving you full access to student admissions, instructor scheduling, and the document compliance vault.',
  },
  {
    q: 'What is the 30-Day Free Trial for Document Renewal Reminders?',
    a: 'Every newly onboarded driving school receives a 30-day free trial of our automated Document Renewal Reminder service. You can upload vehicle fitness certificates, insurance policies, PUC, learner/driving licenses, and permits. Automated reminders are dispatched via WhatsApp to vehicle owners and students before expiration dates, eliminating compliance penalties.',
  },
  {
    q: 'What documents does the compliance vault track?',
    a: 'The DriveShala compliance suite tracks and notifies for Learner Licenses (LL), Permanent Driving Licenses (DL), Vehicle Insurance, Fitness Certificates, Pollution Under Control (PUC), and commercial Permit Renewals.',
  },
  {
    q: 'How does DriveShala help my school acquire new students?',
    a: 'DriveShala provides your school with a verified, top-tier digital presence indexed across our regional learner marketplace. Prospective students looking for RTO-certified training can discover your packages, read verified reviews, and enroll directly with your academy.',
  },
  {
    q: 'Can I manage multiple dual-control vehicles and instructors?',
    a: 'Yes. The school portal allows you to assign certified instructors to designated training vehicles, configure lesson timetables, track student completion rates, and verify Form 5 compliance certifications effortlessly.',
  },
  {
    q: 'Is there any upfront software installation required?',
    a: 'No. The DriveShala School Portal is cloud-native and accessible via any modern desktop browser (Chrome, Edge, Safari, Firefox). You can manage your entire school operations securely from your office desktop, laptop, or tablet.',
  },
  {
    q: 'What happens after I submit my school registration?',
    a: 'Our onboarding specialist will review your submitted RTO registration and contact you within 24 hours to confirm verification and grant complete portal credentials along with your 30-day free trial.',
  },
]

export default function PartnerSchoolPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageContainer>
      <SEOHead
        title="Partner as a Driving School — DriveShala | Modern School Management & Growth"
        description="Transform your Motor Training School with DriveShala. Live desktop portal for student admissions, Form 5 tracking, instructor scheduling, and automated WhatsApp document renewal reminders (30-day free trial)."
        canonical="https://driveshala.com/become-a-partner/school"
      />

      <Header />

      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden bg-[#0A0D14] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(255,208,0,0.12),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,#000_70%,transparent_100%)]" />

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 pt-28 sm:pt-36 lg:pt-44 pb-20 sm:pb-28">
          <div className="max-w-[760px]">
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
              DriveShala School Portal &bull; Live Onboarding
            </div>

            <h1 className="text-[34px] sm:text-[48px] lg:text-[62px] font-black leading-[1.08] tracking-[-0.035em] text-white">
              The Digital Operating System for{' '}
              <span className="text-[#FFD000]">Driving Schools</span>
            </h1>

            <p className="mt-6 text-[16px] sm:text-[18px] lg:text-[19px] text-white/70 leading-[1.7] max-w-[620px]">
              Modernize admissions, schedule instructors, streamline Form 5 compliance, and eliminate RTO penalties with automated WhatsApp renewal alerts.
            </p>

            {/* Trial Offer Callout */}
            <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-white/[0.04] border border-[#FFD000]/30 backdrop-blur-sm max-w-xl">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FFD000] text-[#0A0D14] flex items-center justify-center font-black text-[16px] flex-shrink-0">
                  30
                </div>
                <div>
                  <h4 className="text-[14px] font-bold text-white tracking-wide flex items-center gap-2">
                    30-Day Free Trial Included
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#FFD000]/20 text-[#FFD000] font-semibold border border-[#FFD000]/30 uppercase">
                      Zero Risk
                    </span>
                  </h4>
                  <p className="text-[13px] text-white/70 leading-relaxed mt-1">
                    Every registered school gets 30 days of full, unrestricted access to the automated Document Renewal Reminder service — including LL, DL, Fitness, Insurance, PUC, and Permit renewals.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="https://school.driveshala.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 text-[15px] font-bold text-[#0A0D14] bg-[#FFD000] rounded-xl hover:bg-[#FFE600] transition-all duration-300 active:scale-[0.98] text-center shadow-[0_4px_24px_rgba(255,208,0,0.3)] flex items-center justify-center gap-2"
              >
                Register Your School (Free Trial)
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="#capabilities"
                className="px-7 py-4 text-[14px] font-semibold text-white/80 border border-white/20 rounded-xl hover:bg-white/[0.05] hover:border-white/40 transition-all duration-300 text-center"
              >
                Explore Portal Features ↓
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-[12px] text-white/50">
              <div className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-[#FFD000]">
                  <path d="M13.5 4.5L6.5 11.5L3 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>RTO Form 5 Workflow</span>
              </div>
              <div className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-[#FFD000]">
                  <path d="M13.5 4.5L6.5 11.5L3 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>WhatsApp Expiry Alerts</span>
              </div>
              <div className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-[#FFD000]">
                  <path d="M13.5 4.5L6.5 11.5L3 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Fast Admin Verification</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Key Capabilities ── */}
      <section id="capabilities" className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-slate-200">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[680px] mx-auto text-center mb-16">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A0D14] bg-[#FFD000]/30 px-3 py-1 rounded-md mb-4">
              Enterprise Operations
            </span>
            <h2 className="text-[28px] sm:text-[38px] lg:text-[46px] font-extrabold tracking-[-0.03em] text-[#0A0D14] leading-[1.14]">
              Everything You Need to Run a Modern Driving Academy
            </h2>
            <p className="mt-4 text-[16px] text-slate-600 leading-relaxed">
              Eliminate paper logbooks, lost files, and missed inspection dates with an integrated cloud platform built specifically for Indian Motor Training Schools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                ),
                title: 'Student Admissions & Rosters',
                description: 'Manage candidate registrations from inquiry through enrollment to course completion. Track attendance, practical hours, and Form 5 readiness.',
              },
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                ),
                title: 'Compliance Vault & Expiry Alerts',
                description: 'Safeguard essential documents: Learner License, Driving License, Fitness, Insurance, Pollution (PUC), and commercial Permit Renewals.',
              },
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                ),
                title: 'WhatsApp Automation (30-Day Trial)',
                description: 'Deliver automated expiration warnings directly to students and fleet managers via WhatsApp at 30, 15, and 3-day intervals.',
              },
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                    <line x1="1" y1="10" x2="23" y2="10" />
                  </svg>
                ),
                title: 'Fees & Payment Records',
                description: 'Record course deposits, pending balances, and digital payment confirmations with instant candidate receipts and financial audit trails.',
              },
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                ),
                title: 'Instructor & Fleet Scheduling',
                description: 'Assign dual-control training vehicles and certified instructors to hourly session slots. Eliminate double bookings and idle car hours.',
              },
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                ),
                title: 'RTO Audit Readiness',
                description: 'Keep your school compliant with central and state Motor Vehicle rules. Maintain digital Form 5 registers for instant RTO inspections.',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="group relative p-8 rounded-2xl bg-white border border-slate-200 hover:border-[#0A0D14] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0A0D14] text-[#FFD000] flex items-center justify-center mb-6 group-hover:bg-[#FFD000] group-hover:text-[#0A0D14] transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-[18px] font-bold text-[#0A0D14] tracking-tight mb-2">
                  {feature.title}
                </h3>
                <p className="text-[14px] text-slate-600 leading-[1.65]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Document Categories Focus (Includes Permit Renewal) ── */}
      <section className="py-20 sm:py-28 bg-[#FAFAFC] border-b border-slate-200">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[700px] mx-auto text-center mb-14">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A0D14] bg-[#FFD000]/30 px-3 py-1 rounded-md mb-4">
              Comprehensive Coverage
            </span>
            <h2 className="text-[28px] sm:text-[38px] lg:text-[44px] font-extrabold tracking-[-0.03em] text-[#0A0D14]">
              Supported Document Categories
            </h2>
            <p className="mt-4 text-[15px] sm:text-[16px] text-slate-600 leading-relaxed">
              Upload once. Set expiry dates. DriveShala automatically monitors every expiration timeline and dispatches WhatsApp alerts.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
            {[
              { name: 'Learner License (LL)', tag: 'Candidate' },
              { name: 'Driving License (DL)', tag: 'Instructor / Student' },
              { name: 'Vehicle Fitness', tag: 'School Fleet' },
              { name: 'Vehicle Insurance', tag: 'School Fleet' },
              { name: 'Pollution (PUC)', tag: 'School Fleet' },
              { name: 'Permit Renewal', tag: 'Commercial Permit', highlight: true },
            ].map((doc, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-xl border text-center transition-all duration-200 ${
                  doc.highlight
                    ? 'bg-[#0A0D14] text-white border-[#FFD000]/40 shadow-sm'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div
                  className={`text-[10px] font-bold uppercase tracking-wider mb-2 ${
                    doc.highlight ? 'text-[#FFD000]' : 'text-slate-400'
                  }`}
                >
                  {doc.tag}
                </div>
                <div className="text-[14px] font-bold tracking-tight">
                  {doc.name}
                </div>
                {doc.highlight && (
                  <span className="inline-block mt-2 text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-[#FFD000] text-[#0A0D14] uppercase tracking-wider">
                    New Category
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-[13px] text-slate-500">
              Try the complete document reminder suite free for 30 days. No credit card required.
            </p>
          </div>
        </div>
      </section>

      {/* ── Onboarding Process ── */}
      <SectionWrapper background="white">
        <div className="max-w-[620px] mx-auto text-center mb-14">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A0D14] bg-[#FFD000]/30 px-3 py-1 rounded-md mb-3">
            Onboarding Workflow
          </span>
          <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0A0D14]">
            How School Onboarding Works
          </h2>
          <p className="mt-3 text-[15px] text-slate-600">
            A frictionless, 4-step onboarding journey backed by our operations team.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {[
            {
              step: '01',
              title: 'Submit School Details Online',
              text: 'Complete the quick registration form with your school name, RTO training license details, fleet count, and primary contact number.',
            },
            {
              step: '02',
              title: 'Administrative Review & Approval',
              text: 'The DriveShala verification team checks your operational credentials. During this brief review period, your account status reflects Pending Approval.',
            },
            {
              step: '03',
              title: 'Access Granted & 30-Day Free Trial',
              text: 'Upon quick approval, your School Portal is unlocked immediately with a 30-Day Free Trial on Document Renewal Reminders and student rosters.',
            },
            {
              step: '04',
              title: 'Digital Scale & Operations',
              text: 'Upload candidate documents, set automated WhatsApp reminders, assign instructors to courses, and receive qualified learner inquiries.',
            },
          ].map((item, i, arr) => (
            <div key={item.step} className={`group relative pl-16 ${i < arr.length - 1 ? 'pb-10' : ''}`}>
              {i < arr.length - 1 && (
                <div className="absolute left-[19px] top-10 bottom-0 w-[2px] bg-slate-200" />
              )}
              <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-[#0A0D14] text-[#FFD000] flex items-center justify-center text-[13px] font-extrabold group-hover:bg-[#FFD000] group-hover:text-[#0A0D14] transition-colors duration-300">
                {item.step}
              </div>
              <h3 className="text-[17px] font-bold text-[#0A0D14] mb-1.5 tracking-tight">
                {item.title}
              </h3>
              <p className="text-[14px] text-slate-600 leading-[1.7]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* ── FAQ ── */}
      <section className="py-20 bg-[#FAFAFC] border-t border-slate-200">
        <div className="max-w-[720px] mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A0D14] bg-[#FFD000]/30 px-3 py-1 rounded-md mb-3">
              FAQ
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.03em] text-[#0A0D14]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {schoolFaqs.map((faq, i) => {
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

      {/* ── Final Call to Action ── */}
      <section className="relative py-20 sm:py-28 bg-[#0A0D14] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_120%,rgba(255,208,0,0.15),transparent)]" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 text-center">
          <div className="max-w-[560px] mx-auto">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFD000] mb-4">
              Get Started in Minutes
            </span>
            <h2 className="text-[32px] sm:text-[44px] font-black leading-[1.1] tracking-[-0.035em] text-white">
              Ready to Upgrade Your Driving School?
            </h2>
            <p className="mt-4 text-[16px] text-white/70 leading-relaxed">
              Register now to unlock the DriveShala School Portal with a 30-Day Free Trial for automated document renewal reminders.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://school.driveshala.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 text-[15px] font-bold text-[#0A0D14] bg-[#FFD000] rounded-xl hover:bg-[#FFE600] transition-all duration-300 active:scale-[0.98] shadow-[0_4px_24px_rgba(255,208,0,0.3)] text-center"
              >
                Register Driving School →
              </a>
              <a
                href="mailto:support@driveshala.com?subject=School%20Partnership%20Inquiry"
                className="w-full sm:w-auto px-7 py-4 text-[14px] font-semibold text-white/80 border border-white/20 rounded-xl hover:bg-white/[0.05] transition-all duration-300 text-center"
              >
                Contact Partnerships
              </a>
            </div>
            <p className="mt-6 text-[12px] text-white/40">
              Trusted by RTO-licensed Motor Training Schools across India
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </PageContainer>
  )
}
