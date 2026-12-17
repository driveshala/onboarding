import { useState } from 'react'
import { Link } from 'react-router-dom'
import useScrollReveal from '../../hooks/useScrollReveal'

const faqs = [
  {
    q: 'What is DriveShala?',
    a: 'DriveShala is India\'s driving school network and compliance platform. We connect learners with verified Motor Training Schools, and equip schools with a cloud portal for managing student admissions and automated document renewal reminders.',
  },
  {
    q: 'How do driving schools register?',
    a: 'Schools register directly via school.driveshala.com. After submitting your RTO license and location pin, our team verifies your credentials. Once approved, you get full portal access plus an included free trial for Document Reminder WhatsApp alerts.',
  },
  {
    q: 'What is the Document Reminder trial?',
    a: 'Every verified driving school receives a free trial period of automated document renewal reminders before choosing a plan. Upload vehicle fitness certificates, insurance, PUC, LL/DL, and permit renewals — WhatsApp alerts handle expiry follow-ups.',
  },
  {
    q: 'What document categories are tracked?',
    a: 'The compliance vault tracks Learner Licenses (LL), Driving Licenses (DL), Vehicle Insurance, Fitness Certificates, Pollution Under Control (PUC), and Permit Renewals. WhatsApp alerts are sent before expiry dates.',
  },
  {
    q: 'How does DriveShala help learners?',
    a: 'Learners can find RTO-certified schools in their city, compare courses and pricing, book lessons with verified instructors, and get complete assistance for both the learner license and permanent driving license tests.',
  },
  {
    q: 'What courses are available?',
    a: 'Beginner Driving, Advanced Driving, License Assistance (learner and permanent), Refresher Courses for returning drivers, and Personal Instructor sessions for one-on-one training.',
  },
  {
    q: 'Are all schools verified?',
    a: 'Yes. Every school on DriveShala undergoes verification of their RTO training license, dual-control vehicle fitness, and instructor credentials before being listed.',
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const { ref: sectionRef, isVisible } = useScrollReveal()

  return (
    <section id="faq" className="bg-[#F6F8FC] py-16 sm:py-24 lg:py-32">
      <div ref={sectionRef} className="mx-auto max-w-[700px] px-5 sm:px-6">

        <div className={`text-center mb-10 sm:mb-14 reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}>
          <h2 className="text-[26px] sm:text-[34px] lg:text-[40px] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#102044]">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-[15px] text-brand-body leading-[1.7] max-w-[400px] mx-auto">
            Common questions from schools, learners, and instructors.
          </p>
        </div>

        <div className={`space-y-1 reveal-hidden ${isVisible ? 'reveal-visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={index}
                className={`rounded-lg transition-colors ${isOpen ? 'bg-white' : ''}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between px-4 sm:px-5 py-4 text-left cursor-pointer group"
                  aria-expanded={isOpen}
                >
                  <span className={`text-[15px] font-medium pr-4 transition-colors ${
                    isOpen ? 'text-[#244DED] font-semibold' : 'text-[#102044] group-hover:text-[#244DED]'
                  }`}>
                    {faq.q}
                  </span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={`flex-shrink-0 transition-transform duration-200 text-brand-muted ${isOpen ? 'rotate-180' : ''}`}>
                    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <div className={`accordion-grid ${isOpen ? 'open' : ''}`}>
                  <div className="accordion-inner">
                    <div className="px-4 sm:px-5 pb-4 text-[14px] text-brand-body leading-[1.75]">
                      {faq.a}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className={`mt-10 text-center reveal-hidden ${isVisible ? 'reveal-visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
          <p className="text-[14px] text-brand-body mb-4">Have another question?</p>
          <div className="flex items-center justify-center gap-3">
            <a
              href="https://school.driveshala.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary py-2.5 px-5 text-[14px]"
            >
              Register school
            </a>
            <Link to="/contact" className="btn-outline py-2.5 px-5 text-[14px]">
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
