import SectionWrapper from '../layout/SectionWrapper'

export default function TrustSection() {
  return (
    <SectionWrapper background="white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch rounded-2xl sm:rounded-3xl overflow-hidden border border-brand-border">
          {/* Image side — success story */}
          <div className="aspect-[4/3] lg:aspect-auto overflow-hidden">
            <img
              src="/photos/mirror-highway.jpg"
              alt="DriveShala learner celebrating after passing her driving test"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Content side */}
          <div className="bg-gradient-to-br from-brand-surface to-neutral-100 p-6 sm:p-10 lg:p-14 flex flex-col justify-center">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] mb-3 sm:mb-4">Our Promise</span>
            <h2 className="text-[24px] sm:text-[30px] lg:text-[38px] font-extrabold leading-[1.15] tracking-[-0.025em] text-brand-dark">
              Crafted with Care,{' '}
              <span className="text-[#0A0A0A]">Launching Soon</span>
            </h2>
            <p className="mt-4 text-[14px] sm:text-[15px] text-brand-body leading-[1.7]">
              Every element is refined to deliver a product
              that meets the expectations of modern learners.
            </p>

            <div className="mt-8 space-y-3 sm:space-y-4">
              {[
                {
                  title: 'Premium Mobile Experience',
                  text: 'Native-quality app for reliability, performance, and visual excellence.',
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                      <rect x="4" y="2" width="10" height="14" rx="2" stroke="currentColor" strokeWidth="1.2"/>
                      <path d="M8 13h2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                  ),
                },
                {
                  title: 'Verified School Network',
                  text: 'Only trusted, licensed driving schools on the platform.',
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                      <path d="M9 2l6 3v4.5c0 3.5-2.5 5.5-6 7-3.5-1.5-6-3.5-6-7V5l6-3z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
                      <path d="M6.5 9l2 2 3.5-3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                },
                {
                  title: 'Designed for Confidence',
                  text: 'Clear information and intuitive flows that build learner trust.',
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                      <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.2"/>
                      <path d="M6.5 9l2 2 3.5-3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-3 sm:gap-4 items-start bg-white/80 rounded-xl p-4 sm:p-5 border border-brand-border">
                  <div className="w-9 h-9 rounded-lg bg-[#0A0A0A] text-[#FAFAFA]/20 text-[#0A0A0A] flex items-center justify-center flex-shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-brand-dark text-[14px] sm:text-[15px] tracking-tight">{item.title}</p>
                    <p className="text-[12px] sm:text-[13px] text-brand-muted mt-0.5 leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
