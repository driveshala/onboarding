import SectionWrapper from '../layout/SectionWrapper'

const reasons = [
  {
    title: 'Built for Modern Learners',
    description: 'Digital-first experiences. Discovery to booking to tracking — familiar, fast, and intuitive.',
    image: '/photos/steering-open-road.jpg',
    imageAlt: 'Young learner using DriveShala app on her smartphone',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#0A0A0A]">
        <rect x="5" y="2" width="14" height="20" rx="3" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M10 19h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M9 8h6M9 11h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'Clarity at Every Step',
    description: 'No hidden fees or vague scheduling. Transparent information, clear pricing, real-time availability.',
    image: '/photos/mirror-highway.jpg',
    imageAlt: 'DriveShala school management system showing transparent scheduling',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#0A0A0A]">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M8 12l3 3 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'Focused on Trust',
    description: 'Every listed driving school is verified. Quality and reliability so learners can build confidence.',
    image: '/photos/instructor-evaluation.jpg',
    imageAlt: 'DriveShala instructor discussing training plan with a student',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#0A0A0A]">
        <path d="M12 3l8 4v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V7l8-4z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'Premium from Day One',
    description: 'From first open to last lesson — a polished, cohesive experience reflecting the seriousness of driving.',
    image: '/photos/mirror-highway.jpg',
    imageAlt: 'Confident DriveShala graduate with driving license',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#0A0A0A]">
        <path d="M12 3l2.5 5H20l-4 3.5 1.5 5.5L12 13.5 6.5 17l1.5-5.5L4 8h5.5L12 3z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

export default function WhyDriveShalaSection() {
  return (
    <SectionWrapper id="why-driveshala" background="white">
      <div className="max-w-[580px] mx-auto text-center mb-10 sm:mb-16 lg:mb-20">
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] mb-3 sm:mb-4">Why DriveShala</span>
        <h2 className="text-[26px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
          More Than a{' '}
          <span className="text-[#0A0A0A]">Booking App</span>
        </h2>
      </div>

      <div className="space-y-5 sm:space-y-6">
        {reasons.map((reason, index) => (
          <div
            key={reason.title}
            className="group grid grid-cols-1 lg:grid-cols-5 gap-0 items-stretch rounded-2xl sm:rounded-3xl overflow-hidden border border-brand-border bg-white premium-card"
          >
            <div className={`lg:col-span-2 aspect-[16/10] lg:aspect-auto overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
              <img
                src={reason.image}
                alt={reason.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>

            <div className={`lg:col-span-3 flex items-center p-6 sm:p-8 lg:p-12 xl:p-16 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#0A0A0A] text-[#FAFAFA]/20 flex items-center justify-center mb-5">
                  {reason.icon}
                </div>
                <h3 className="text-[20px] sm:text-[24px] font-bold text-brand-dark mb-2 sm:mb-3 tracking-tight group-hover:text-[#0A0A0A] transition-colors duration-300">
                  {reason.title}
                </h3>
                <p className="text-[15px] sm:text-[16px] text-brand-body leading-[1.7] max-w-[440px]">
                  {reason.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
