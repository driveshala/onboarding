import SectionWrapper from '../layout/SectionWrapper'

const features = [
  {
    title: 'Intelligent Booking',
    description: 'Book lessons with real-time availability. Select instructor, vehicle, and time — confirmed instantly.',
    image: '/photos/steering-open-road.jpg',
    imageAlt: 'Learner using DriveShala app for intelligent lesson booking',
    icon: (
      <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
        <rect x="3" y="4" width="16" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M3 8h16M7 2v3M15 2v3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <circle cx="11" cy="14" r="1.5" fill="currentColor"/>
      </svg>
    ),
  },
  {
    title: 'Course Packages',
    description: 'Browse defined lesson packages with transparent pricing. Choose exactly the training you need.',
    image: '/photos/instructor-evaluation.jpg',
    imageAlt: 'Theory training classroom session as part of a DriveShala course',
    icon: (
      <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
        <path d="M3 5h16v12a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M3 5l8 5 8-5" stroke="currentColor" strokeWidth="1.3"/>
      </svg>
    ),
  },
  {
    title: 'Slot Scheduling',
    description: 'View open slots across days and weeks. Find the perfect fit without back-and-forth calls.',
    image: '/photos/steering-open-road.jpg',
    imageAlt: 'DriveShala app showing available lesson time slots',
    icon: (
      <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M11 7v4.5l3 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'In-Car Training',
    description: 'Learn from certified instructors in well-maintained vehicles. Build road confidence with guided practice.',
    image: '/photos/cockpit-two-lane.jpg',
    imageAlt: 'DriveShala instructor guiding student during an in-car lesson',
    icon: (
      <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
        <path d="M4 15l1.5-5.5a2 2 0 011.9-1.5h7.2a2 2 0 011.9 1.5L18 15" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M2 15h18v2a2 2 0 01-2 2H4a2 2 0 01-2-2v-2z" stroke="currentColor" strokeWidth="1.3"/>
        <circle cx="6.5" cy="15" r="1" fill="currentColor"/>
        <circle cx="15.5" cy="15" r="1" fill="currentColor"/>
      </svg>
    ),
  },
  {
    title: 'Session Visibility',
    description: 'Always know what is next — date, time, instructor, and location for every upcoming lesson.',
    image: '/photos/mirror-highway.jpg',
    imageAlt: 'DriveShala management dashboard showing session details',
    icon: (
      <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="4" stroke="currentColor" strokeWidth="1.3"/>
        <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.3" strokeDasharray="2 2"/>
        <circle cx="11" cy="11" r="1" fill="currentColor"/>
      </svg>
    ),
  },
  {
    title: 'Certification Ready',
    description: 'Complete structured training designed to prepare you for your driving test with confidence.',
    image: '/photos/mirror-highway.jpg',
    imageAlt: 'DriveShala learner holding her driving certification',
    icon: (
      <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
        <path d="M11 3l2 4.5H18l-3.5 3 1.5 4.5L11 12.5 6 15l1.5-4.5L4 7.5h5L11 3z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

export default function FeaturesSection() {
  return (
    <SectionWrapper id="features" background="light">
      <div className="max-w-[580px] mx-auto text-center mb-10 sm:mb-16 lg:mb-20">
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] mb-3 sm:mb-4">Features</span>
        <h2 className="text-[26px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
          Designed for{' '}
          <span className="text-[#0A0A0A]">Excellence</span>
        </h2>
        <p className="mt-4 text-[15px] lg:text-[17px] text-brand-body leading-[1.7] max-w-[460px] mx-auto">
          Every feature exists with purpose — organized, transparent, enjoyable.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {features.map((feature) => (
          <div key={feature.title} className="premium-card bg-white rounded-xl sm:rounded-2xl border border-brand-border hover:border-[#0A0A0A]/30 group overflow-hidden">
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={feature.image}
                alt={feature.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="p-5 sm:p-7">
              <div className="w-10 h-10 rounded-xl bg-[#0A0A0A] text-[#FAFAFA]/20 text-[#0A0A0A] flex items-center justify-center mb-4 group-hover:bg-[#0A0A0A] text-[#FAFAFA]/30 transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-[16px] sm:text-[17px] font-bold text-brand-dark mb-2 tracking-tight">{feature.title}</h3>
              <p className="text-[13px] sm:text-[14px] text-brand-body leading-[1.7]">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
