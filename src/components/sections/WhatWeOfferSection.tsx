import useScrollReveal from '../../hooks/useScrollReveal'

const steps = [
  {
    num: '01',
    title: 'Find a School',
    desc: 'Enter your location and browse verified driving schools near you.',
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand-yellow)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>,
  },
  {
    num: '02',
    title: 'Book Lessons',
    desc: 'Choose your course, pick a schedule, and book instantly from your phone.',
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand-yellow)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>,
  },
  {
    num: '03',
    title: 'Get Licensed',
    desc: 'Complete training, pass the test, and get full license support.',
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand-yellow)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3 6.2 6.8 1-5 4.8 1.2 6.8L12 17.8l-6 3 1.2-6.8-5-4.8 6.8-1L12 2z"/></svg>,
  },
]

export default function WhatWeOfferSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="what-we-offer" className="bg-white relative py-14 sm:py-24 lg:py-32">
      <div className="absolute inset-0 bg-dots opacity-[0.12]" />
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">

        <div ref={ref} className={`text-center mb-10 sm:mb-14 lg:mb-18 reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}>
          <p className="text-[11px] sm:text-[12px] font-semibold text-brand-yellow tracking-[0.14em] uppercase mb-3">Simple Process</p>
          <h2 className="font-display text-[24px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.1] tracking-[-0.025em] text-brand-dark">
            How It Works
          </h2>
          <p className="mt-3 text-[13px] sm:text-[15px] text-brand-body leading-[1.7] max-w-[400px] mx-auto">
            Three simple steps to start your driving journey.
          </p>
        </div>

        {/* Desktop: horizontal with connectors */}
        <div className="hidden sm:grid sm:grid-cols-3 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {steps.map((step, i) => (
            <div key={step.num} className={`relative text-center reveal-hidden reveal-delay-${i + 1} ${isVisible ? 'reveal-visible' : ''}`}>
              {i < 2 && (
                <div className="hidden sm:block absolute top-[28px] left-[calc(50%+32px)] right-[calc(-50%+32px)] border-t-2 border-dashed border-brand-yellow/30 z-0" />
              )}
              <div className="w-14 h-14 rounded-2xl bg-white border-2 border-brand-yellow/30 flex items-center justify-center mx-auto mb-4 relative z-10" style={{ boxShadow: 'var(--shadow-md)' }}>
                {step.icon}
              </div>
              <span className="text-[11px] font-bold text-brand-yellow tracking-[0.15em] uppercase mb-1.5 block">Step {step.num}</span>
              <h3 className="font-display text-[18px] sm:text-[20px] font-bold text-brand-dark tracking-tight mb-2">{step.title}</h3>
              <p className="text-[13px] sm:text-[14px] text-brand-body leading-[1.7] max-w-[260px] mx-auto">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Mobile: vertical timeline with connecting line */}
        <div className="sm:hidden relative pl-12 max-w-sm mx-auto">
          {/* Vertical line */}
          <div className="absolute left-[22px] top-4 bottom-4 w-[1.5px] bg-brand-yellow/30" />

          {steps.map((step, i) => (
            <div key={step.num} className={`relative mb-8 last:mb-0 reveal-hidden reveal-delay-${i + 1} ${isVisible ? 'reveal-visible' : ''}`}>
              {/* Icon on the line */}
              <div className="absolute -left-12 top-0 w-11 h-11 rounded-xl bg-white border-2 border-brand-yellow/30 flex items-center justify-center z-10" style={{ boxShadow: 'var(--shadow-sm)' }}>
                {step.icon}
              </div>
              <span className="text-[10px] font-bold text-brand-yellow tracking-[0.15em] uppercase block mb-1">Step {step.num}</span>
              <h3 className="font-display text-[16px] font-bold text-brand-dark tracking-tight mb-1.5">{step.title}</h3>
              <p className="text-[13px] text-brand-body leading-[1.65]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
