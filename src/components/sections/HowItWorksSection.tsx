import SectionWrapper from '../layout/SectionWrapper'

const steps = [
  {
    step: '01',
    title: 'Explore Schools',
    description: 'Browse verified driving schools. Review courses, pricing, and availability in one place.',
    image: '/photos/instructor-evaluation.jpg',
    imageAlt: 'DriveShala certified instructor standing next to a branded training vehicle',
  },
  {
    step: '02',
    title: 'Choose Your Path',
    description: 'Select the lesson package that fits your goals — beginner or advanced, manual or automatic.',
    image: '/photos/instructor-evaluation.jpg',
    imageAlt: 'Driving theory classroom session with instructor explaining road signs and rules',
  },
  {
    step: '03',
    title: 'Book Your Slot',
    description: 'Pick your preferred date, time, and instructor. Confirm instantly with real-time availability.',
    image: '/photos/steering-open-road.jpg',
    imageAlt: 'Learner using the DriveShala app on smartphone to book a driving lesson',
  },
  {
    step: '04',
    title: 'Start Learning',
    description: 'Arrive prepared with session details and reminders. Focus on driving — we handle logistics.',
    image: '/photos/cockpit-two-lane.jpg',
    imageAlt: 'DriveShala instructor guiding a student during an on-road driving lesson',
  },
  {
    step: '05',
    title: 'Get Certified',
    description: 'Complete your training, pass your test, and earn your license with confidence and preparation.',
    image: '/photos/mirror-highway.jpg',
    imageAlt: 'DriveShala learner proudly showing her driving license after passing the test',
  },
]

export default function HowItWorksSection() {
  return (
    <SectionWrapper id="how-it-works" background="white">
      {/* Header */}
      <div className="max-w-[580px] mx-auto text-center mb-10 sm:mb-16 lg:mb-20">
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] mb-3 sm:mb-4">
          How It Works
        </span>
        <h2 className="text-[26px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
          From Search to{' '}
          <span className="text-[#0A0A0A]">Confidence</span>
        </h2>
        <p className="mt-4 text-[15px] lg:text-[17px] text-brand-body leading-[1.7] max-w-[420px] mx-auto">
          Five clear steps. One seamless experience. Every detail designed
          for intuitive, premium learning.
        </p>
      </div>

      {/* Steps — alternating image/text layout */}
      <div className="space-y-6 sm:space-y-8">
        {steps.map((item, index) => (
          <div
            key={item.step}
            className={`group grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch rounded-2xl sm:rounded-3xl overflow-hidden border border-brand-border bg-white premium-card ${
              index % 2 === 1 ? 'lg:direction-rtl' : ''
            }`}
          >
            {/* Image */}
            <div className={`aspect-[4/3] lg:aspect-auto overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
              <img
                src={item.image}
                alt={item.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>

            {/* Content */}
            <div className={`flex flex-col justify-center p-6 sm:p-8 lg:p-12 xl:p-16 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div className="flex items-center gap-3 mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#0A0A0A] text-[#FAFAFA] flex items-center justify-center text-[#0A0A0A] text-[13px] sm:text-[14px] font-black group-hover:bg-[#0A0A0A] text-[#FAFAFA]-dark transition-colors duration-300 flex-shrink-0">
                  {item.step}
                </div>
                <div className="h-[2px] flex-1 bg-gradient-to-r from-[#0A0A0A]/40 to-transparent rounded-full" />
              </div>
              <h3 className="text-[20px] sm:text-[24px] lg:text-[28px] font-bold text-brand-dark mb-2 sm:mb-3 tracking-tight">
                {item.title}
              </h3>
              <p className="text-[14px] sm:text-[16px] text-brand-body leading-[1.7] max-w-[400px]">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
