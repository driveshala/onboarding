import { useState, useCallback } from 'react'
import useScrollReveal from '../../hooks/useScrollReveal'

const courseTypes = [
  { label: 'Beginner Driving', value: 'beginner' },
  { label: 'Advanced Driving', value: 'advanced' },
  { label: 'License Assistance', value: 'license' },
  { label: 'Refresher Course', value: 'refresher' },
]

export default function HeroSection() {
  const [location, setLocation] = useState('')
  const [courseType, setCourseType] = useState('')
  const [date, setDate] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [locating, setLocating] = useState(false)
  const { ref: heroRef, isVisible } = useScrollReveal({ threshold: 0.05 })

  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) return
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&format=json`
          )
          const data = await res.json()
          const parts = []
          if (data.address?.suburb) parts.push(data.address.suburb)
          else if (data.address?.neighbourhood) parts.push(data.address.neighbourhood)
          if (data.address?.city || data.address?.town) parts.push(data.address.city || data.address.town)
          setLocation(parts.join(', ') || data.display_name?.split(',').slice(0, 2).join(',') || 'Location detected')
        } catch {
          setLocation(`${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`)
        }
        setLocating(false)
      },
      () => { setLocating(false) },
      { enableHighAccuracy: true, timeout: 8000 }
    )
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const resetForm = () => {
    setSubmitted(false)
    setLocation('')
    setCourseType('')
    setDate('')
  }

  return (
    <section id="home" className="bg-[#0A0D14] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(255,208,0,0.12),transparent_70%)]" />

      <div
        ref={heroRef}
        className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12 pt-24 sm:pt-32 lg:pt-40 pb-12 sm:pb-18 lg:pb-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 xl:gap-16 items-center">

          {/* Left: Content + Form */}
          <div className={`reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#FFD000]/30 text-[#FFD000] text-[11px] sm:text-[12px] font-bold tracking-wider uppercase mb-5">
              <span className="size-2 rounded-full bg-[#FFD000] animate-pulse" />
              India's Verified Driving School Network
            </div>

            <h1 className="font-display text-[32px] sm:text-[44px] lg:text-[54px] xl:text-[60px] font-black leading-[1.08] tracking-[-0.035em] text-white">
              Learn Driving.
              <br />
              <span className="text-gradient">Get Licensed.</span>
              <br />
              With Confidence.
            </h1>

            <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] lg:text-[17px] text-white/70 leading-[1.75] max-w-[460px]">
              Discover licensed driving schools, book dual-control car lessons with certified trainers, and get end-to-end RTO test assistance.
            </p>

            {/* Quick Action Badges */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://school.driveshala.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFD000] text-[#0A0D14] text-xs font-bold shadow-sm hover:bg-[#E5BC00] transition"
              >
                <span>For Schools: Register &amp; Onboard</span>
                <span className="text-[10px] bg-black text-[#FFD000] px-1.5 py-0.5 rounded font-black">Free</span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 text-white text-xs font-semibold hover:bg-white/15 transition border border-white/10"
              >
                Explore Driving Courses ↓
              </a>
            </div>

            {/* Branded Booking Form */}
            {!submitted ? (
              <div className="mt-8 max-w-[480px]">
                <div className="rounded-2xl p-[1.5px] bg-gradient-to-br from-[#FFD000]/40 via-white/10 to-[#FFD000]/20">
                  <form onSubmit={handleSubmit} className="bg-white rounded-[14.5px] p-5 sm:p-6" style={{ boxShadow: 'var(--shadow-xl)' }}>
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-[12px] font-bold text-slate-900 tracking-wider uppercase">Find Driving Schools Near You</p>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        RTO Verified
                      </span>
                    </div>

                    <div className="relative mb-3">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M10 2C7 2 4.5 4.5 4.5 7.5c0 4.5 5.5 10.5 5.5 10.5s5.5-6 5.5-10.5C15.5 4.5 13 2 10 2z" stroke="currentColor" strokeWidth="1.5"/><circle cx="10" cy="7.5" r="2" stroke="currentColor" strokeWidth="1.3"/></svg>
                      </div>
                      <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Enter your area / city (e.g. Indiranagar, Bangalore)" className="form-input" id="hero-location" />
                      <button type="button" onClick={detectLocation} disabled={locating} title="Detect my location" className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-40">
                        {locating ? (
                          <svg className="animate-spin w-4 h-4 text-[#FFD000]" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" strokeDasharray="50" strokeDashoffset="20" strokeLinecap="round"/></svg>
                        ) : (
                          <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="3" stroke="#64748B" strokeWidth="1.3"/><path d="M9 2v3M9 13v3M2 9h3M13 9h3" stroke="#64748B" strokeWidth="1.3" strokeLinecap="round"/></svg>
                        )}
                      </button>
                    </div>

                    <div className="relative mb-3">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <svg width="18" height="18" viewBox="0 0 22 22" fill="none"><path d="M4 15l1.5-5.5a2 2 0 011.9-1.5h7.2a2 2 0 011.9 1.5L18 15" stroke="currentColor" strokeWidth="1.4"/><path d="M2 15h18v2a2 2 0 01-2 2H4a2 2 0 01-2-2v-2z" stroke="currentColor" strokeWidth="1.4"/><circle cx="6.5" cy="15" r="1" fill="currentColor"/><circle cx="15.5" cy="15" r="1" fill="currentColor"/></svg>
                      </div>
                      <select value={courseType} onChange={(e) => setCourseType(e.target.value)} className="form-select" id="hero-course-type">
                        <option value="" disabled>Select course type</option>
                        {courseTypes.map((ct) => (<option key={ct.value} value={ct.value}>{ct.label}</option>))}
                      </select>
                      <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                    </div>

                    <div className="relative mb-4">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <svg width="18" height="18" viewBox="0 0 22 22" fill="none"><rect x="3" y="4" width="16" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.4"/><path d="M3 9h16M7 2v3M15 2v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                      </div>
                      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="form-input cursor-pointer" id="hero-date" />
                    </div>

                    <button type="submit" className="btn-primary w-full text-[15px] py-3.5 font-bold rounded-xl group" id="hero-cta">
                      Find Verified Schools
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-200 group-hover:translate-x-0.5"><path d="M3.5 8h9M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </button>
                  </form>
                </div>
                <p className="text-[11px] text-white/40 mt-2 text-center tracking-wide">
                  100% verified instructors &middot; Dual-control pedals &middot; Doorstep pick-up
                </p>
              </div>
            ) : (
              <div className="mt-8 booking-card p-6 sm:p-8 max-w-[480px] animate-scale-in">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-black border border-[#FFD000]/40 flex items-center justify-center p-2 flex-shrink-0">
                    <img src="/logo/symbol-yellow-transparent.svg" alt="DriveShala" className="size-7 object-contain" />
                  </div>
                  <div>
                    <h3 className="text-[17px] font-bold text-slate-900 tracking-tight font-display">Priority Booking Request</h3>
                    <p className="text-xs text-slate-500">Connecting you to certified schools in your area</p>
                  </div>
                </div>
                <p className="text-[14px] text-slate-600 leading-[1.7] mb-5">
                  Thank you for your request. Our partnerships team verifies all driving school instructors before dispatching lesson schedules. We will contact you shortly.
                </p>
                <button onClick={resetForm} className="btn-primary py-3 px-6 text-[14px]">Search Again</button>
              </div>
            )}

            {/* Trust Indicators */}
            <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6 max-w-[480px]">
              {['RTO Form 5 Certified', 'Transparent Pricing', 'Zero Hidden Fees'].map((item) => (
                <span key={item} className="flex items-center gap-2 text-[12px] text-white/80 font-medium">
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="#FFD000" strokeWidth="1.5"/><path d="M5 8l2 2 4-4" stroke="#FFD000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Hero Image */}
          <div className={`hidden sm:block reveal-hidden ${isVisible ? 'reveal-visible' : ''}`} style={{ transitionDelay: '0.15s' }}>
            <div className="rounded-2xl overflow-hidden border border-white/10" style={{ boxShadow: '0 0 40px rgba(255,208,0,0.15), var(--shadow-xl)' }}>
              <img
                src="/images/im9.png"
                alt="DriveShala learner celebrating after passing her driving test"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>

        {/* Pre-launch Stats */}
        <div className={`mt-12 sm:mt-16 py-8 border-t border-white/10 reveal-hidden ${isVisible ? 'reveal-visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
          <div className="grid grid-cols-3 gap-4 max-w-[540px] mx-auto">
            <div className="text-center">
              <span className="block text-[26px] sm:text-[32px] font-black text-[#FFD000] tracking-tight font-display leading-tight">50+</span>
              <span className="text-[12px] font-medium text-white/70 mt-1 block">Partner Schools</span>
            </div>
            <div className="text-center">
              <span className="block text-[26px] sm:text-[32px] font-black text-[#FFD000] tracking-tight font-display leading-tight">10+</span>
              <span className="text-[12px] font-medium text-white/70 mt-1 block">Cities In India</span>
            </div>
            <div className="text-center">
              <span className="block text-[26px] sm:text-[32px] font-black text-[#FFD000] tracking-tight font-display leading-tight">100%</span>
              <span className="text-[12px] font-medium text-white/70 mt-1 block">RTO Compliant</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
