import useScrollReveal from '../../hooks/useScrollReveal'

export default function AboutBrandSection() {
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal()
  const { ref: imageRef, isVisible: imageVisible } = useScrollReveal()

  return (
    <section id="about-brand" className="bg-white py-16 sm:py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Image */}
          <div ref={imageRef} className={`reveal-hidden ${imageVisible ? 'reveal-visible' : ''}`}>
            <div className="rounded-2xl overflow-hidden">
              <img
                src="/photos/steering-open-road.jpg"
                alt="DriveShala branded car driving in a modern city"
                className="w-full h-auto object-cover aspect-[16/10] sm:aspect-[4/5]"
                loading="lazy"
              />
            </div>
          </div>

          {/* Content */}
          <div ref={contentRef} className={`reveal-hidden ${contentVisible ? 'reveal-visible' : ''}`} style={{ transitionDelay: '0.08s' }}>
            <p className="text-[12px] font-medium text-brand-muted tracking-wide uppercase mb-3">About DriveShala</p>

            <h2 className="text-[26px] sm:text-[34px] lg:text-[40px] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0A0A0A]">
              Building India's most trusted driving school network
            </h2>

            <p className="mt-5 text-[15px] text-brand-body leading-[1.75] max-w-[480px]">
              DriveShala connects learners with certified motor training schools across India. From the basics of driving to getting your permanent license, we make the process structured, safe, and transparent.
            </p>

            <p className="mt-3 text-[15px] text-brand-body leading-[1.75] max-w-[480px]">
              Every school on our network undergoes RTO license verification. Every instructor holds a valid commercial driving badge. No exceptions.
            </p>

            <div className="mt-8 flex items-center gap-8">
              <div>
                <span className="block text-[28px] font-bold text-[#0A0A0A] tracking-tight">50+</span>
                <span className="text-[13px] text-brand-muted">Schools</span>
              </div>
              <div className="w-px h-10 bg-brand-border" />
              <div>
                <span className="block text-[28px] font-bold text-[#0A0A0A] tracking-tight">10+</span>
                <span className="text-[13px] text-brand-muted">Cities</span>
              </div>
              <div className="w-px h-10 bg-brand-border" />
              <div>
                <span className="block text-[28px] font-bold text-[#0A0A0A] tracking-tight">100%</span>
                <span className="text-[13px] text-brand-muted">RTO verified</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
