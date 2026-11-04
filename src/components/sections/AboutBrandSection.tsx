import useScrollReveal from '../../hooks/useScrollReveal'

export default function AboutBrandSection() {
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal()
  const { ref: imageRef, isVisible: imageVisible } = useScrollReveal()

  return (
    <section id="about-brand" className="bg-brand-surface py-14 sm:py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 xl:gap-16 items-center">

          {/* Image — shows first on mobile, left on desktop */}
          <div ref={imageRef} className={`lg:col-span-5 reveal-hidden ${imageVisible ? 'reveal-visible' : ''}`}>
            <div className="rounded-2xl overflow-hidden" style={{ boxShadow: 'var(--shadow-xl)' }}>
              <img
                src="/images/im7.png"
                alt="DriveShala branded car driving in a modern city"
                className="w-full h-auto object-cover aspect-[16/10] sm:aspect-[4/5]"
                loading="lazy"
              />
            </div>
          </div>

          {/* Content */}
          <div ref={contentRef} className={`lg:col-span-7 reveal-hidden ${contentVisible ? 'reveal-visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
            <p className="text-[11px] sm:text-[12px] font-semibold text-brand-yellow tracking-[0.14em] uppercase mb-3">About DriveShala</p>

            <h2 className="font-display text-[24px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.08] tracking-[-0.025em] text-brand-dark">
              Learn Driving.
              <span className="block text-[28px] sm:text-[38px] lg:text-[50px] mt-0.5">
                <span className="text-gradient">Drive Your Future.</span>
              </span>
            </h2>

            <p className="mt-4 text-[14px] sm:text-[15px] text-brand-body leading-[1.75] max-w-[520px]">
              DriveShala connects learners with certified driving schools across India. From learning the basics to getting your license, we make the journey simple, safe, and stress-free.
            </p>

            <p className="mt-3 text-[14px] sm:text-[15px] text-brand-body leading-[1.75] max-w-[520px]">
              Certified instructors, verified schools, and complete license assistance — all in one platform.
            </p>

            {/* Pre-launch Stats — honest numbers only */}
            <div className="mt-8 sm:mt-10 grid grid-cols-3 gap-4 sm:gap-6 max-w-[380px]">
              <div>
                <span className="block text-[22px] sm:text-[28px] lg:text-[32px] font-extrabold text-brand-yellow leading-tight tracking-tight font-display">50+</span>
                <span className="text-[11px] sm:text-[12px] text-brand-muted mt-0.5 block">Schools</span>
              </div>
              <div>
                <span className="block text-[22px] sm:text-[28px] lg:text-[32px] font-extrabold text-brand-yellow leading-tight tracking-tight font-display">10+</span>
                <span className="text-[11px] sm:text-[12px] text-brand-muted mt-0.5 block">Cities</span>
              </div>
              <div>
                <span className="block text-[22px] sm:text-[28px] lg:text-[32px] font-extrabold text-brand-yellow leading-tight tracking-tight font-display">100%</span>
                <span className="text-[11px] sm:text-[12px] text-brand-muted mt-0.5 block">Verified</span>
              </div>
            </div>

            <div className="mt-6 h-px bg-brand-border max-w-[380px]" />
            <p className="mt-4 text-[12px] font-semibold tracking-wide text-brand-dark uppercase">India's Leading Motor Training School Network & Compliance Platform</p>
          </div>
        </div>
      </div>
    </section>
  )
}
