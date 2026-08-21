import useScrollReveal from '../../hooks/useScrollReveal'

const services = [
  {
    title: 'Beginner Driving',
    desc: 'Structured lessons from certified instructors for first-time learners.',
    icon: <svg width="26" height="26" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 20l2.5-8a2.5 2.5 0 012.4-1.8h6.2a2.5 2.5 0 012.4 1.8L22 20"/><path d="M4 20h20v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2z"/><circle cx="8.5" cy="20" r="1.2"/><circle cx="19.5" cy="20" r="1.2"/><text x="14" y="8.5" textAnchor="middle" fill="currentColor" fontSize="8" fontWeight="700" stroke="none">L</text></svg>,
  },
  {
    title: 'Advanced Driving',
    desc: 'Improve city and highway skills with expert guidance.',
    icon: <svg width="26" height="26" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3L4 17h10l-1 8 11-14H14l1-8z"/></svg>,
  },
  {
    title: 'License Assistance',
    desc: 'End-to-end help with LLR and Driving License process.',
    icon: <svg width="26" height="26" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="22" height="16" rx="3"/><path d="M8 12h5M8 15.5h3"/><rect x="17" y="10" width="5" height="6" rx="1.5"/></svg>,
  },
  {
    title: 'Refresher Course',
    desc: 'Rebuild confidence after a break with guided practice.',
    icon: <svg width="26" height="26" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6v7h7"/><path d="M4.5 18a10 10 0 106.3-9.4L2 13"/></svg>,
  },
  {
    title: 'Personal Instructor',
    desc: 'Learn from experienced trainers at your own pace.',
    icon: <svg width="26" height="26" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="14" cy="9" r="5"/><path d="M5 25c0-4 4-7.5 9-7.5s9 3.5 9 7.5"/></svg>,
  },
  {
    title: 'Nearby Schools',
    desc: 'Compare verified schools with transparent pricing.',
    icon: <svg width="26" height="26" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3C10 3 7 6 7 9.5 7 15 14 24 14 24s7-9 7-14.5C21 6 18 3 14 3z"/><circle cx="14" cy="9.5" r="3"/></svg>,
  },
]

export default function ServicesSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal()

  return (
    <section id="services" className="bg-brand-surface relative py-14 sm:py-24 lg:py-32">
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">

        <div ref={headerRef} className={`text-center mb-8 sm:mb-14 lg:mb-18 reveal-hidden ${headerVisible ? 'reveal-visible' : ''}`}>
          <p className="text-[11px] sm:text-[12px] font-semibold text-brand-yellow tracking-[0.14em] uppercase mb-3">What We Offer</p>
          <h2 className="font-display text-[24px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.1] tracking-[-0.025em] text-brand-dark">
            Our Services
          </h2>
          <p className="mt-3 text-[13px] sm:text-[15px] text-brand-body leading-[1.7] max-w-[400px] mx-auto">
            Everything you need to learn driving and get licensed.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`bg-white border border-brand-border rounded-2xl p-4 sm:p-6 lg:p-7 group transition-all duration-200 hover:border-brand-yellow/30 reveal-hidden reveal-delay-${Math.min(i + 1, 6)} ${gridVisible ? 'reveal-visible' : ''}`}
              style={{ boxShadow: 'var(--shadow-sm)' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-lg)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-sm)' }}
            >
              <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-brand-blue/[0.04] flex items-center justify-center text-brand-body group-hover:text-brand-yellow group-hover:bg-brand-yellow/[0.15] transition-all duration-200 mb-3 sm:mb-5">
                {service.icon}
              </div>
              <h3 className="text-[14px] sm:text-[17px] font-bold text-brand-dark tracking-tight font-display mb-1 sm:mb-2">
                {service.title}
              </h3>
              <p className="text-[12px] sm:text-[14px] text-brand-body leading-[1.6] sm:leading-[1.7]">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
