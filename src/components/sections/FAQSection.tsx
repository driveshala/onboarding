import { useState } from 'react'
import { Link } from 'react-router-dom'
import useScrollReveal from '../../hooks/useScrollReveal'

const faqs = [
  { q: 'What is DriveShala?', a: 'DriveShala is India\'s premier driving school booking platform. We help learners discover trusted driving schools, book lessons effortlessly, and manage their entire driving education journey from one elegant interface.' },
  { q: 'How does DriveShala help learners?', a: 'DriveShala removes the complexity from learning to drive. Instead of phone calls and scattered schedules, learners get a streamlined digital experience with real-time booking, transparent pricing, and smart reminders — all from their phone.' },
  { q: 'What courses are available?', a: 'Beginner Driving, Advanced Driving, License Assistance for LLR and driving license processes, Refresher Courses for those returning after a break, and access to Personal Instructors near you.' },
  { q: 'Is the app available on Android and iPhone?', a: 'DriveShala is being built for both Android and iOS. The app will be available for free on Google Play Store and Apple App Store once launched.' },
  { q: 'When will the app launch?', a: 'DriveShala is in its final stages of development and will be launching soon. Our team is focused on delivering a polished, high-quality product.' },
  { q: 'How do I find driving schools near me?', a: 'Enter your location, select your course type, choose a date, and we will show you the best verified driving schools near you with transparent pricing and ratings.' },
  { q: 'Are the driving schools verified?', a: 'Yes. Every school on DriveShala goes through rigorous verification — licensing, vehicle safety, instructor credentials, and training quality.' },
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
            <p className="text-[11px] sm:text-[12px] font-semibold text-brand-yellow tracking-[0.14em] uppercase mb-3">Support</p>
            <h2 className="font-display text-[24px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.1] tracking-[-0.025em] text-brand-dark">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-[13px] sm:text-[15px] text-brand-body leading-[1.7] max-w-[400px] mx-auto">
              Everything you need to know about DriveShala.
            </p>
          </div>

          <div ref={listRef} className="space-y-2">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index
              return (
                <div
                  key={index}
                  className={`bg-white rounded-xl border transition-all duration-200 reveal-hidden reveal-delay-${Math.min(index + 1, 6)} ${listVisible ? 'reveal-visible' : ''} ${
                    isOpen ? 'border-brand-yellow border-l-[3px]' : 'border-brand-border border-l-[3px]'
                  }`}
                  style={isOpen ? { boxShadow: 'var(--shadow-md)' } : {}}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center gap-3 px-4 sm:px-6 py-4 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[11px] sm:text-[12px] font-bold text-brand-muted font-display w-5 sm:w-6 flex-shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className={`flex-1 text-[14px] sm:text-[15px] font-semibold transition-colors duration-200 ${
                      isOpen ? 'text-brand-dark' : 'text-brand-dark hover:text-brand-yellow'
                    }`}>
                      {faq.q}
                    </span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={`flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}>
                      <path d="M6 4l4 4-4 4" stroke={isOpen ? 'var(--color-brand-yellow)' : '#6B7A99'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <div className={`accordion-grid ${isOpen ? 'open' : ''}`}>
                    <div className="accordion-inner">
                      <div className="px-4 sm:px-6 pb-4 pl-[44px] sm:pl-[60px] text-[13px] sm:text-[14px] text-brand-body leading-[1.7]">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className={`mt-8 sm:mt-10 text-center reveal-hidden ${listVisible ? 'reveal-visible' : ''}`} style={{ transitionDelay: '0.4s' }}>
            <p className="text-[13px] sm:text-[14px] text-brand-body mb-3">Still have questions?</p>
            <Link to="/contact" className="btn-outline py-3 px-6 text-[14px]">
              Contact Us
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3.5 8h9M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
