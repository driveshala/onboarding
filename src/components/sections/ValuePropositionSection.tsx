import SectionWrapper from '../layout/SectionWrapper'

const values = [
  {
    title: 'Seamless Booking',
    description: 'Reserve lessons in seconds. Choose your instructor, time, and vehicle type — all from one intuitive interface.',
    image: '/photos/steering-open-road.jpg',
    imageAlt: 'Learner using the DriveShala app to book a driving lesson',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-[#0A0A0A]">
        <rect x="3" y="4" width="18" height="17" rx="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M3 9h18M8 2v3M16 2v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="12" cy="15" r="1.5" fill="currentColor"/>
      </svg>
    ),
  },
  {
    title: 'Trusted Learning',
    description: 'Every driving school is verified. Know what to expect before your first lesson — curriculum, credentials, and ratings.',
    image: '/photos/instructor-evaluation.jpg',
    imageAlt: 'DriveShala instructor explaining the training plan to a student',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-[#0A0A0A]">
        <path d="M12 3l8 4v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V7l8-4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'Mobile-First Design',
    description: 'Manage your driving education from your phone — book, reschedule, track progress, and receive reminders effortlessly.',
    image: '/photos/steering-open-road.jpg',
    imageAlt: 'DriveShala mobile app showing lesson tracking and booking features',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-[#0A0A0A]">
        <rect x="6" y="2" width="12" height="20" rx="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M10 19h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'Real-Time Scheduling',
    description: 'See available slots live. No phone calls, no guesswork. Pick times that work and get instant confirmation.',
    image: '/photos/mirror-highway.jpg',
    imageAlt: 'Driving school staff managing schedules through the DriveShala platform',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-[#0A0A0A]">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 7v5.5l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
]

export default function ValuePropositionSection() {
  return (
    <SectionWrapper id="value" background="light">
      <div className="max-w-[580px] mx-auto text-center mb-10 sm:mb-16 lg:mb-20">
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] mb-3 sm:mb-4">
          Why It Matters
        </span>
        <h2 className="text-[26px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
          Built Around{' '}
          <span className="text-[#0A0A0A]">What Matters</span>
        </h2>
        <p className="mt-4 text-[15px] lg:text-[17px] text-brand-body leading-[1.7] max-w-[460px] mx-auto">
          Every detail removes friction and replaces it with clarity and confidence.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {values.map((item) => (
          <div key={item.title} className="premium-card bg-white rounded-xl sm:rounded-2xl border border-brand-border group overflow-hidden">
            <div className="aspect-[16/9] overflow-hidden">
              <img
                src={item.image}
                alt={item.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="p-6 sm:p-8">
              <div className="w-10 h-10 rounded-xl bg-[#0A0A0A] text-[#FAFAFA]/20 flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-[17px] sm:text-[19px] font-bold text-brand-dark mb-2 tracking-tight">{item.title}</h3>
              <p className="text-[14px] sm:text-[15px] text-brand-body leading-[1.7]">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
