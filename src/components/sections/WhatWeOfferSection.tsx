import useScrollReveal from '../../hooks/useScrollReveal'

const steps = [
  {
    num: '01',
    title: 'Find a school',
    desc: 'Enter your location and browse verified driving schools near you.',
  },
  {
    num: '02',
    title: 'Book lessons',
    desc: 'Choose your course type, pick a schedule, and book directly.',
  },
  {
    num: '03',
    title: 'Get your license',
    desc: 'Complete training with certified instructors and pass the RTO test.',
  },
]

export default function WhatWeOfferSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="what-we-offer" className="bg-[#F9FAFB] py-16 sm:py-24 lg:py-32">
      <div ref={ref} className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">

        <div className={`text-center mb-12 sm:mb-16 reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}>
          <h2 className="text-[26px] sm:text-[34px] lg:text-[40px] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0A0A0A]">
            How it works
          </h2>
          <p className="mt-3 text-[15px] text-brand-body leading-[1.7] max-w-[380px] mx-auto">
            Three steps to start your driving journey.
          </p>
        </div>

        {/* Desktop */}
        <div className="hidden sm:grid sm:grid-cols-3 gap-8 lg:gap-12 max-w-4xl mx-auto">
          {steps.map((step, i) => (
            <div key={step.num} className={`relative text-center reveal-hidden reveal-delay-${i + 1} ${isVisible ? 'reveal-visible' : ''}`}>
              {i < 2 && (
                <div className="hidden sm:block absolute top-[20px] left-[calc(50%+28px)] right-[calc(-50%+28px)] border-t border-dashed border-slate-300 z-0" />
              )}
              <div className="w-10 h-10 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center mx-auto mb-5 relative z-10 text-[13px] font-semibold">
                {step.num}
              </div>
              <h3 className="text-[18px] font-semibold text-[#0A0A0A] tracking-tight mb-2">{step.title}</h3>
              <p className="text-[14px] text-brand-body leading-[1.7] max-w-[260px] mx-auto">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Mobile */}
        <div className="sm:hidden relative pl-14 max-w-sm mx-auto">
          <div className="absolute left-[19px] top-4 bottom-4 w-px bg-slate-200" />
          {steps.map((step, i) => (
            <div key={step.num} className={`relative mb-8 last:mb-0 reveal-hidden reveal-delay-${i + 1} ${isVisible ? 'reveal-visible' : ''}`}>
              <div className="absolute -left-14 top-0 w-10 h-10 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center z-10 text-[13px] font-semibold">
                {step.num}
              </div>
              <h3 className="text-[16px] font-semibold text-[#0A0A0A] tracking-tight mb-1.5">{step.title}</h3>
              <p className="text-[14px] text-brand-body leading-[1.65]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
