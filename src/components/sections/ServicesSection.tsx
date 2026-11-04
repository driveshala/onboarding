import useScrollReveal from '../../hooks/useScrollReveal'

const services = [
  {
    title: 'Beginner Driving',
    desc: 'Structured lessons from certified instructors with dual-control cars. Start from scratch.',
    icon: <svg width="22" height="22" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 20l2.5-8a2.5 2.5 0 012.4-1.8h6.2a2.5 2.5 0 012.4 1.8L22 20"/><path d="M4 20h20v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2z"/><circle cx="8.5" cy="20" r="1.2"/><circle cx="19.5" cy="20" r="1.2"/><text x="14" y="8.5" textAnchor="middle" fill="currentColor" fontSize="8" fontWeight="700" stroke="none">L</text></svg>,
  },
  {
    title: 'Advanced Driving',
    desc: 'Improve city navigation, highway driving, and night driving confidence.',
    icon: <svg width="22" height="22" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3L4 17h10l-1 8 11-14H14l1-8z"/></svg>,
  },
  {
    title: 'License Assistance',
    desc: 'Complete guidance through the Learner License and Driving License process.',
    icon: <svg width="22" height="22" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="22" height="16" rx="3"/><path d="M8 12h5M8 15.5h3"/><rect x="17" y="10" width="5" height="6" rx="1.5"/></svg>,
  },
  {
    title: 'Refresher Course',
    desc: 'Rebuild confidence after a break from driving with guided practice sessions.',
    icon: <svg width="22" height="22" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6v7h7"/><path d="M4.5 18a10 10 0 106.3-9.4L2 13"/></svg>,
  },
  {
    title: 'Personal Instructor',
    desc: 'One-on-one lessons with a dedicated trainer at your own pace and schedule.',
    icon: <svg width="22" height="22" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="14" cy="9" r="5"/><path d="M5 25c0-4 4-7.5 9-7.5s9 3.5 9 7.5"/></svg>,
  },
  {
    title: 'Nearby Schools',
    desc: 'Compare verified schools in your area with transparent pricing and reviews.',
    icon: <svg width="22" height="22" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3C10 3 7 6 7 9.5 7 15 14 24 14 24s7-9 7-14.5C21 6 18 3 14 3z"/><circle cx="14" cy="9.5" r="3"/></svg>,
  },
]

export default function ServicesSection() {
  const { ref: sectionRef, isVisible } = useScrollReveal()

  return (
    <section id="services" className="bg-white py-16 sm:py-24 lg:py-32">
      <div ref={sectionRef} className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">

        <div className={`max-w-[480px] mb-10 sm:mb-14 reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}>
          <h2 className="text-[26px] sm:text-[34px] lg:text-[40px] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0A0D14]">
            Our services
          </h2>
          <p className="mt-3 text-[15px] text-brand-body leading-[1.7]">
            Everything you need from your first lesson to your final license.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-border rounded-2xl overflow-hidden border border-brand-border">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`bg-white p-6 sm:p-8 group reveal-hidden reveal-delay-${Math.min(i + 1, 6)} ${isVisible ? 'reveal-visible' : ''}`}
            >
              <div className="w-10 h-10 rounded-lg bg-[#F9FAFB] flex items-center justify-center text-[#0A0D14] mb-4">
                {service.icon}
              </div>
              <h3 className="text-[16px] font-semibold text-[#0A0D14] tracking-tight mb-1.5">
                {service.title}
              </h3>
              <p className="text-[14px] text-brand-body leading-[1.65]">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
