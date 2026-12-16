import SectionWrapper from '../layout/SectionWrapper'

export default function AppExperienceSection() {
  return (
    <SectionWrapper id="app-experience" background="light">
      <div className="max-w-[580px] mx-auto text-center mb-10 sm:mb-16 lg:mb-20">
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] mb-3 sm:mb-4">The Experience</span>
        <h2 className="text-[26px] sm:text-[34px] lg:text-[44px] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-dark">
          Crafted for{' '}
          <span className="text-[#0A0A0A]">Excellence</span>
        </h2>
        <p className="mt-4 text-[15px] lg:text-[17px] text-brand-body leading-[1.7] max-w-[460px] mx-auto">
          Built with the same attention to detail you expect from the best digital products.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5 max-w-5xl mx-auto">
        {/* Large card — App in hand */}
        <div className="sm:col-span-7 premium-card bg-white rounded-xl sm:rounded-2xl border border-brand-border group overflow-hidden">
          <div className="aspect-[16/10] overflow-hidden">
            <img src="/photos/steering-open-road.jpg" alt="DriveShala mobile app showing lesson dashboard" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
          </div>
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="w-10 h-10 rounded-xl bg-[#0A0A0A] text-[#FAFAFA]/20 flex items-center justify-center mb-4 text-[#0A0A0A]">
              <svg width="20" height="20" viewBox="0 0 22 22" fill="none"><path d="M3 4h16v12a2 2 0 01-2 2H5a2 2 0 01-2-2V4z" stroke="currentColor" strokeWidth="1.3"/><path d="M3 4l8 5 8-5" stroke="currentColor" strokeWidth="1.3"/><path d="M7 20h8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
            </div>
            <h3 className="text-[17px] sm:text-[19px] font-bold text-brand-dark mb-2 tracking-tight">Polished User Journey</h3>
            <p className="text-[14px] sm:text-[15px] text-brand-body leading-[1.7]">
              Clean layouts, clear hierarchy, and intuitive navigation — managing driving education, effortlessly.
            </p>
          </div>
        </div>

        {/* Small card — In-car training */}
        <div className="sm:col-span-5 premium-card bg-white rounded-xl sm:rounded-2xl border border-brand-border group overflow-hidden">
          <div className="aspect-[4/3] overflow-hidden">
            <img src="/photos/cockpit-two-lane.jpg" alt="Student learning to drive with DriveShala instructor" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
          </div>
          <div className="p-6 sm:p-8">
            <div className="w-10 h-10 rounded-xl bg-[#0A0A0A] text-[#FAFAFA]/20 flex items-center justify-center mb-4 text-[#0A0A0A]">
              <svg width="20" height="20" viewBox="0 0 22 22" fill="none"><path d="M4 15l1.5-5.5a2 2 0 011.9-1.5h7.2a2 2 0 011.9 1.5L18 15" stroke="currentColor" strokeWidth="1.3"/><path d="M2 15h18v2a2 2 0 01-2 2H4a2 2 0 01-2-2v-2z" stroke="currentColor" strokeWidth="1.3"/><circle cx="6.5" cy="15" r="1" fill="currentColor"/><circle cx="15.5" cy="15" r="1" fill="currentColor"/></svg>
            </div>
            <h3 className="text-[17px] sm:text-[19px] font-bold text-brand-dark mb-2 tracking-tight">Hands-On Training</h3>
            <p className="text-[14px] sm:text-[15px] text-brand-body leading-[1.7]">
              Professional instructors guide you through real-world driving scenarios with patience and expertise.
            </p>
          </div>
        </div>

        {/* Small card — Classroom */}
        <div className="sm:col-span-5 premium-card bg-white rounded-xl sm:rounded-2xl border border-brand-border group overflow-hidden">
          <div className="aspect-[4/3] overflow-hidden">
            <img src="/photos/instructor-evaluation.jpg" alt="Theory classroom session with instructor teaching traffic rules" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
          </div>
          <div className="p-6 sm:p-8">
            <div className="w-10 h-10 rounded-xl bg-[#0A0A0A] text-[#FAFAFA]/20 flex items-center justify-center mb-4 text-[#0A0A0A]">
              <svg width="20" height="20" viewBox="0 0 22 22" fill="none"><rect x="3" y="3" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.3"/><path d="M7 19h8M11 15v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
            </div>
            <h3 className="text-[17px] sm:text-[19px] font-bold text-brand-dark mb-2 tracking-tight">Theory + Practice</h3>
            <p className="text-[14px] sm:text-[15px] text-brand-body leading-[1.7]">
              Comprehensive training covering road rules, traffic signs, and practical driving — a complete education.
            </p>
          </div>
        </div>

        {/* Large card — School management */}
        <div className="sm:col-span-7 premium-card bg-white rounded-xl sm:rounded-2xl border border-brand-border group overflow-hidden">
          <div className="aspect-[16/10] overflow-hidden">
            <img src="/photos/mirror-highway.jpg" alt="Driving school administrator managing bookings on DriveShala" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
          </div>
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="w-10 h-10 rounded-xl bg-[#0A0A0A] text-[#FAFAFA]/20 flex items-center justify-center mb-4 text-[#0A0A0A]">
              <svg width="20" height="20" viewBox="0 0 22 22" fill="none"><path d="M3 12l3-4 3 2 4-6 3 4 3-2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/><rect x="3" y="3" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.3"/></svg>
            </div>
            <h3 className="text-[17px] sm:text-[19px] font-bold text-brand-dark mb-2 tracking-tight">Modern Management</h3>
            <p className="text-[14px] sm:text-[15px] text-brand-body leading-[1.7]">
              Upcoming sessions, completed lessons, comprehensive progress — an organized view of your entire education.
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
