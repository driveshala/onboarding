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
    <section id="home" className="bg-[#001233] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(245,166,35,0.08),transparent_70%)]" />

      <div
        ref={heroRef}
        className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12 pt-20 sm:pt-28 lg:pt-36 pb-10 sm:pb-16 lg:pb-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 xl:gap-16 items-center">

          {/* Left: Content + Form */}
          <div className={`reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}>
            <p className="text-[11px] sm:text-[12px] font-semibold text-brand-yellow tracking-[0.14em] uppercase mb-3 sm:mb-4">India's #1 Platform</p>

            <h1 className="font-display text-[28px] sm:text-[40px] lg:text-[50px] xl:text-[56px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white">
              Find and Book
              <br />
              <span className="text-gradient">Driving Schools</span>
              <br />
              Near You
            </h1>

            <p className="mt-4 sm:mt-5 text-[14px] sm:text-[15px] lg:text-[16px] text-[rgba(255,255,255,0.7)] leading-[1.7] max-w-[420px]">
              Discover certified driving schools, compare pricing, and book lessons instantly.
            </p>

            {/* Branded Booking Form */}
            {!submitted ? (
              <div className="mt-6 sm:mt-8 max-w-[460px]">
                <div className="rounded-2xl p-[1.5px] bg-gradient-to-br from-brand-yellow/40 via-brand-border/20 to-brand-blue/40">
                  <form onSubmit={handleSubmit} className="bg-white rounded-[14.5px] p-4 sm:p-5" style={{ boxShadow: 'var(--shadow-lg)' }}>
                    <p className="text-[11px] font-bold text-brand-muted tracking-[0.1em] uppercase mb-3">Find Your Driving School</p>

                    <div className="relative mb-2.5">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-brand-muted">
                        <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M10 2C7 2 4.5 4.5 4.5 7.5c0 4.5 5.5 10.5 5.5 10.5s5.5-6 5.5-10.5C15.5 4.5 13 2 10 2z" stroke="currentColor" strokeWidth="1.5"/><circle cx="10" cy="7.5" r="2" stroke="currentColor" strokeWidth="1.3"/></svg>
                      </div>
                      <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Enter your location" className="form-input" id="hero-location" />
                      <button type="button" onClick={detectLocation} disabled={locating} title="Detect my location" className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-xl hover:bg-brand-surface transition-colors cursor-pointer disabled:opacity-40">
                        {locating ? (
                          <svg className="animate-spin w-4 h-4 text-brand-blue" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" strokeDasharray="50" strokeDashoffset="20" strokeLinecap="round"/></svg>
                        ) : (
                          <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="3" stroke="#6B7A99" strokeWidth="1.3"/><path d="M9 2v3M9 13v3M2 9h3M13 9h3" stroke="#6B7A99" strokeWidth="1.3" strokeLinecap="round"/></svg>
                        )}
                      </button>
                    </div>

                    <div className="relative mb-2.5">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-brand-muted">
                        <svg width="18" height="18" viewBox="0 0 22 22" fill="none"><path d="M4 15l1.5-5.5a2 2 0 011.9-1.5h7.2a2 2 0 011.9 1.5L18 15" stroke="currentColor" strokeWidth="1.4"/><path d="M2 15h18v2a2 2 0 01-2 2H4a2 2 0 01-2-2v-2z" stroke="currentColor" strokeWidth="1.4"/><circle cx="6.5" cy="15" r="1" fill="currentColor"/><circle cx="15.5" cy="15" r="1" fill="currentColor"/></svg>
                      </div>
                      <select value={courseType} onChange={(e) => setCourseType(e.target.value)} className="form-select" id="hero-course-type">
                        <option value="" disabled>Select course type</option>
                        {courseTypes.map((ct) => (<option key={ct.value} value={ct.value}>{ct.label}</option>))}
                      </select>
                      <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-brand-muted">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                    </div>

                    <div className="relative mb-3.5">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-brand-muted">
                        <svg width="18" height="18" viewBox="0 0 22 22" fill="none"><rect x="3" y="4" width="16" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.4"/><path d="M3 9h16M7 2v3M15 2v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                      </div>
                      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="form-input cursor-pointer" id="hero-date" />
                    </div>

                    <button type="submit" className="btn-primary w-full text-[15px] py-3.5 font-semibold rounded-xl group" id="hero-cta">
                      Find Driving Schools
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-200 group-hover:translate-x-0.5"><path d="M3.5 8h9M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </button>
                  </form>
                </div>
                <p className="text-[10px] text-brand-muted/60 mt-2 text-center tracking-wide">Powered by DriveShala</p>
              </div>
            ) : (
              <div className="mt-6 sm:mt-8 booking-card p-5 sm:p-8 max-w-[460px] animate-scale-in">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-brand-border flex items-center justify-center flex-shrink-0">
                    <img src="/logo.png" alt="DriveShala" className="w-6 h-6 object-contain" />
                  </div>
                  <div>
                    <h3 className="text-[16px] sm:text-[17px] font-bold text-brand-dark tracking-tight font-display">Launching Soon</h3>
                    <p className="text-[12px] text-brand-muted">We are coming to your area shortly</p>
                  </div>
                </div>
                <p className="text-[14px] text-brand-body leading-[1.7] mb-5">
                  We are building a premium booking experience for driving schools across India.
                </p>
                <button onClick={resetForm} className="btn-primary py-3 px-6 text-[14px]">Search Again</button>
              </div>
            )}

            {/* Trust Indicators — pre-launch safe */}
            <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-4 sm:gap-6 max-w-[460px]">
              {['Verified Schools', 'Transparent Pricing', 'Launching Soon'].map((item) => (
                <span key={item} className="flex items-center gap-1.5 text-[11px] sm:text-[12px] text-[rgba(255,255,255,0.7)] font-medium">
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="var(--color-brand-yellow)" strokeWidth="1.2"/><path d="M5 8l2 2 4-4" stroke="var(--color-brand-yellow)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Hero Image — different from About section */}
          <div className={`hidden sm:block reveal-hidden ${isVisible ? 'reveal-visible' : ''}`} style={{ transitionDelay: '0.15s' }}>
            <div className="rounded-2xl overflow-hidden" style={{ boxShadow: '0 0 30px rgba(245,166,35,0.15), var(--shadow-xl)' }}>
              <img
                src="/images/im9.png"
                alt="DriveShala branded training car on a modern city road"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>

        {/* Pre-launch Stats — honest, safe numbers */}
        <div className={`mt-10 sm:mt-14 lg:mt-18 py-6 sm:py-8 border-t border-[rgba(255,255,255,0.1)] reveal-hidden ${isVisible ? 'reveal-visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
          <div className="grid grid-cols-3 gap-4 max-w-[480px] mx-auto">
            <div className="text-center">
              <span className="block text-[22px] sm:text-[26px] lg:text-[30px] font-extrabold text-brand-yellow tracking-tight font-display leading-tight">50+</span>
              <span className="text-[11px] sm:text-[12px] font-medium text-[rgba(255,255,255,0.6)] mt-1 block">Partner Schools</span>
            </div>
            <div className="text-center">
              <span className="block text-[22px] sm:text-[26px] lg:text-[30px] font-extrabold text-brand-yellow tracking-tight font-display leading-tight">10+</span>
              <span className="text-[11px] sm:text-[12px] font-medium text-[rgba(255,255,255,0.6)] mt-1 block">Cities Covered</span>
            </div>
            <div className="text-center">
              <span className="block text-[22px] sm:text-[26px] lg:text-[30px] font-extrabold text-brand-yellow tracking-tight font-display leading-tight">100%</span>
              <span className="text-[11px] sm:text-[12px] font-medium text-[rgba(255,255,255,0.6)] mt-1 block">Verified Schools</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
