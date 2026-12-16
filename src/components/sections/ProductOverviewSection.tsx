import SectionWrapper from '../layout/SectionWrapper'

export default function ProductOverviewSection() {
  return (
    <SectionWrapper id="product-overview" background="white">
      <div className="fine-separator mb-14 sm:mb-20 lg:mb-24" />

      <div className="max-w-[580px] mx-auto text-center">
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] mb-3 sm:mb-4">
          The Platform
        </span>
        <h2 className="text-[26px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
          Driving Education,{' '}
          <span className="text-[#0A0A0A]">Reimagined</span>
        </h2>
        <p className="mt-4 sm:mt-5 text-[15px] lg:text-[17px] text-brand-body leading-[1.7] max-w-[500px] mx-auto">
          DriveShala is a premium mobile platform that connects learners with
          trusted driving schools. From discovering the right course to
          managing every lesson — clarity replaces complexity.
        </p>
      </div>

      <div className="mt-10 sm:mt-16 lg:mt-20">
        {/* Featured banner image */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden mb-6 sm:mb-8 aspect-[21/9] sm:aspect-[3/1]">
          <img
            src="/photos/steering-open-road.jpg"
            alt="DriveShala branded training car driving on a modern city road"
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/60 via-brand-dark/20 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 sm:p-8 lg:p-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/50 mb-1">Premium Fleet</p>
            <p className="text-[18px] sm:text-[22px] lg:text-[26px] font-extrabold text-white tracking-tight leading-tight">
              Modern vehicles. Professional instructors.
              <br className="hidden sm:block" />
              Certified training you can trust.
            </p>
          </div>
        </div>

        {/* Three pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-brand-border rounded-xl sm:rounded-2xl overflow-hidden border border-brand-border">
          {[
            {
              title: 'Discover',
              text: 'Find trusted driving schools and courses near you with verified details and transparent pricing.',
              image: '/photos/instructor-evaluation.jpg',
              imageAlt: 'DriveShala certified instructor ready to guide your driving journey',
              icon: (
                <svg width="20" height="20" viewBox="0 0 22 22" fill="none" className="text-[#0A0A0A]">
                  <circle cx="10" cy="10" r="6" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M15 15l4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
              ),
            },
            {
              title: 'Book',
              text: 'Reserve time slots in seconds. Choose packages, confirm instantly, and manage from one place.',
              image: '/photos/steering-open-road.jpg',
              imageAlt: 'DriveShala app showing lesson booking on a smartphone',
              icon: (
                <svg width="20" height="20" viewBox="0 0 22 22" fill="none" className="text-[#0A0A0A]">
                  <rect x="3" y="4" width="16" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M3 8h16M7 2v3M15 2v3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
              ),
            },
            {
              title: 'Learn',
              text: 'Track progress, stay on schedule with reminders, and build driving confidence lesson by lesson.',
              image: '/photos/cockpit-two-lane.jpg',
              imageAlt: 'Student learning to drive with a DriveShala instructor',
              icon: (
                <svg width="20" height="20" viewBox="0 0 22 22" fill="none" className="text-[#0A0A0A]">
                  <path d="M3 16l4-5 4 3 5-7 3 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
            },
          ].map((item) => (
            <div key={item.title} className="bg-white group">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6 sm:p-8 lg:p-10">
                <div className="w-10 h-10 rounded-xl bg-[#0A0A0A] text-[#FAFAFA]/20 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-[18px] sm:text-[20px] font-bold text-brand-dark mb-2 sm:mb-3 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-[14px] sm:text-[15px] text-brand-body leading-[1.7]">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
