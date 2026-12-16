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
    <section id="home" className="bg-[#0A0A0A] text-white">
      <div
        ref={heroRef}
        className={`mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10 pt-28 sm:pt-36 lg:pt-44 pb-16 sm:pb-20 lg:pb-28 reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Left — copy */}
          <div className="lg:pt-4">
            <p className="text-[13px] text-white/40 font-medium mb-5">
              For learner drivers and driving schools
            </p>

            <h1 className="text-[34px] sm:text-[44px] lg:text-[52px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
              Find a verified driving school near you
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] text-white/55 leading-[1.7] max-w-[440px]">
              Discover licensed motor training schools, book lessons with certified trainers, and get end-to-end RTO test preparation.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#services" className="btn-primary py-3 px-6 text-[14px]">
                Explore courses
              </a>
              <a
                href="https://school.driveshala.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] text-white/50 hover:text-white font-medium transition-colors inline-flex items-center gap-1.5"
              >
                Register your school
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3.5 8h9M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
            </div>

            {/* Stats */}
            <div className="mt-14 pt-8 border-t border-white/[0.06]">
              <div className="flex flex-wrap items-baseline gap-x-10 gap-y-4">
                <div>
                  <span className="text-[28px] font-bold text-white tracking-tight">50+</span>
                  <span className="text-[13px] text-white/35 ml-2">Partner schools</span>
                </div>
                <div>
                  <span className="text-[28px] font-bold text-white tracking-tight">10+</span>
                  <span className="text-[13px] text-white/35 ml-2">Cities</span>
                </div>
                <div className="text-[13px] text-white/35">All RTO-certified</div>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="lg:mt-2">
            {!submitted ? (
              <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-xl">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-[15px] font-semibold text-slate-900">Find driving schools</h2>
                  <span className="text-[11px] font-medium text-[#0A0A0A] bg-[#0A0A0A]/[0.06] px-2 py-0.5 rounded">Verified</span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="relative">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <svg width="17" height="17" viewBox="0 0 20 20" fill="none"><path d="M10 2C7 2 4.5 4.5 4.5 7.5c0 4.5 5.5 10.5 5.5 10.5s5.5-6 5.5-10.5C15.5 4.5 13 2 10 2z" stroke="currentColor" strokeWidth="1.5"/><circle cx="10" cy="7.5" r="2" stroke="currentColor" strokeWidth="1.3"/></svg>
                    </div>
                    <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Your area or city" className="form-input" />
                    <button type="button" onClick={detectLocation} disabled={locating} title="Detect location" className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-40">
                      {locating ? (
                        <svg className="animate-spin w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" strokeDasharray="50" strokeDashoffset="20" strokeLinecap="round"/></svg>
                      ) : (
                        <svg width="15" height="15" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="3" stroke="#9ca3b8" strokeWidth="1.3"/><path d="M9 2v3M9 13v3M2 9h3M13 9h3" stroke="#9ca3b8" strokeWidth="1.3" strokeLinecap="round"/></svg>
                      )}
                    </button>
                  </div>

                  <div className="relative">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <svg width="17" height="17" viewBox="0 0 22 22" fill="none"><path d="M4 15l1.5-5.5a2 2 0 011.9-1.5h7.2a2 2 0 011.9 1.5L18 15" stroke="currentColor" strokeWidth="1.4"/><path d="M2 15h18v2a2 2 0 01-2 2H4a2 2 0 01-2-2v-2z" stroke="currentColor" strokeWidth="1.4"/><circle cx="6.5" cy="15" r="1" fill="currentColor"/><circle cx="15.5" cy="15" r="1" fill="currentColor"/></svg>
                    </div>
                    <select value={courseType} onChange={(e) => setCourseType(e.target.value)} className="form-select">
                      <option value="" disabled>Course type</option>
                      {courseTypes.map((ct) => (<option key={ct.value} value={ct.value}>{ct.label}</option>))}
                    </select>
                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <svg width="17" height="17" viewBox="0 0 22 22" fill="none"><rect x="3" y="4" width="16" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.4"/><path d="M3 9h16M7 2v3M15 2v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                    </div>
                    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="form-input cursor-pointer" />
                  </div>

                  <button type="submit" className="w-full py-3.5 bg-[#0A0A0A] text-white text-[14px] font-semibold rounded-xl hover:bg-[#1a1f2e] transition-colors cursor-pointer mt-1">
                    Search schools
                  </button>
                </form>

                <p className="text-[11px] text-slate-400 mt-3.5 text-center">
                  Dual-control cars · Certified trainers · Doorstep pick-up
                </p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl animate-scale-in">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#0A0A0A]/[0.06] flex items-center justify-center flex-shrink-0">
                    <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M6 10l3 3 5-6" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <div>
                    <h3 className="text-[16px] font-semibold text-slate-900">Request received</h3>
                    <p className="text-[13px] text-slate-500">We'll connect you with schools near you</p>
                  </div>
                </div>
                <p className="text-[14px] text-slate-600 leading-[1.7] mb-5">
                  Our team verifies every instructor before connecting you. You'll hear from us shortly.
                </p>
                <button onClick={resetForm} className="text-[14px] font-medium text-[#0A0A0A] hover:text-slate-600 transition-colors cursor-pointer">
                  ← Search again
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
