import { useState } from 'react'
import { Link } from 'react-router-dom'
import useScrollReveal from '../../hooks/useScrollReveal'

const faqs = [
  {
    q: 'What is DriveShala?',
    a: 'DriveShala is India\'s premier mobility training and school compliance network. We connect learners with verified Motor Training Schools, provide students with structured lesson tracking, and equip driving schools with a comprehensive cloud portal for admissions and automated document renewals.',
  },
  {
    q: 'How do Driving Schools onboard with DriveShala?',
    a: 'Driving schools can register directly via our school portal (https://school.driveshala.com). Following verification of RTO licensing and fleet details by our verification team, your school portal account is approved with instant access to student admissions and document tracking.',
  },
  {
    q: 'What is the 30-Day Free Trial on Document Renewal Reminders?',
    a: 'Every newly onboarded driving school receives 30 days of full, unrestricted access to the automated Document Renewal Reminder service. You can upload vehicle fitness certificates, insurance, PUC, LL/DL, and commercial permit renewals with automated WhatsApp alerts.',
  },
  {
    q: 'What document categories are supported by the compliance vault?',
    a: 'The DriveShala compliance suite tracks expiration timelines and sends WhatsApp alerts for Learner Licenses (LL), Permanent Driving Licenses (DL), Vehicle Insurance, Fitness Certificates, Pollution Under Control (PUC), and commercial Permit Renewals.',
  },
  {
    q: 'How does DriveShala help learners?',
    a: 'DriveShala replaces chaotic scheduling and phone calls with structured, high-quality driving education. Learners find RTO-certified schools in their pin code, track curriculum progress, and prepare thoroughly for the practical driving test.',
  },
  {
    q: 'What training courses can students book?',
    a: 'Complete Beginner Driving, Defensive Driving, License Assistance for Learner and Driving License tests, Refresher Courses for experienced drivers returning to traffic, and Personal Instructor 1-on-1 sessions.',
  },
  {
    q: 'Are all partner driving schools certified?',
    a: 'Yes. Every school on DriveShala undergoes stringent verification of their RTO training license, dual-control vehicle fitness, instructor badges, and safety equipment.',
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { ref: listRef, isVisible: listVisible } = useScrollReveal()

  return (
    <section id="faq" className="bg-brand-surface py-14 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
        <div className="max-w-[760px] mx-auto">

          <div ref={headerRef} className={`text-center mb-8 sm:mb-12 reveal-hidden ${headerVisible ? 'reveal-visible' : ''}`}>
            <p className="text-[11px] sm:text-[12px] font-semibold text-[#0A0D14] bg-[#FFD000]/30 px-3 py-1 rounded-md inline-block tracking-[0.14em] uppercase mb-3">
              Knowledge Base
            </p>
            <h2 className="font-display text-[24px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.1] tracking-[-0.025em] text-brand-dark">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-[13px] sm:text-[15px] text-brand-body leading-[1.7] max-w-[440px] mx-auto">
              Everything you need to know about DriveShala for schools, learners, and instructors.
            </p>
          </div>

          <div ref={listRef} className="space-y-2">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index
              return (
                <div
                  key={index}
                  className={`bg-white rounded-xl border transition-all duration-200 reveal-hidden reveal-delay-${Math.min(index + 1, 6)} ${listVisible ? 'reveal-visible' : ''} ${
                    isOpen ? 'border-[#0A0D14] border-l-[4px]' : 'border-brand-border border-l-[3px]'
                  }`}
                  style={isOpen ? { boxShadow: 'var(--shadow-md)' } : {}}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center gap-3 px-4 sm:px-6 py-4 sm:py-5 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[11px] sm:text-[12px] font-bold text-brand-muted font-display w-5 sm:w-6 flex-shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className={`flex-1 text-[14px] sm:text-[15px] font-semibold transition-colors duration-200 ${
                      isOpen ? 'text-brand-dark' : 'text-brand-dark group-hover:text-black'
                    }`}>
                      {faq.q}
                    </span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={`flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}>
                      <path d="M6 4l4 4-4 4" stroke="#0A0D14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <div className={`accordion-grid ${isOpen ? 'open' : ''}`}>
                    <div className="accordion-inner">
                      <div className="px-4 sm:px-6 pb-4 sm:pb-5 pl-[44px] sm:pl-[60px] text-[13px] sm:text-[14px] text-brand-body leading-[1.75]">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className={`mt-8 sm:mt-10 text-center reveal-hidden ${listVisible ? 'reveal-visible' : ''}`} style={{ transitionDelay: '0.4s' }}>
            <p className="text-[13px] sm:text-[14px] text-brand-body mb-3">Looking to onboard your school or have further questions?</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="https://school.driveshala.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary py-3 px-6 text-[14px]"
              >
                Register Driving School
              </a>
              <Link to="/contact" className="btn-outline py-3 px-6 text-[14px]">
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
