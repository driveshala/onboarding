import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'


export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <PageContainer>
      <SEOHead
        title="Contact DriveShala — Reach Out to Our Team"
        description="Have a question, partnership inquiry, or need support? Contact the DriveShala team. We're here to help with driving education, school partnerships, and platform inquiries."
        canonical="https://driveshala.com/contact"
      />

      <Header />

      <main className="bg-white">

        {/* ═══════ Hero ═══════ */}
        <section className="pt-20 sm:pt-28 lg:pt-36 pb-12 sm:pb-18 lg:pb-24">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
            <div className="max-w-[700px]">
              <p className="text-[11px] sm:text-[13px] font-semibold text-brand-yellow mb-3 sm:mb-4 tracking-[0.14em] uppercase">Contact</p>
              <h1 className="font-display text-[28px] sm:text-[40px] lg:text-[56px] xl:text-[64px] font-extrabold leading-[1.06] tracking-[-0.04em] text-brand-dark">
                Let's talk.
              </h1>
              <p className="mt-3 sm:mt-4 text-[14px] sm:text-[16px] lg:text-[18px] text-brand-body leading-[1.65] max-w-[480px]">
                Whether you have a question about the platform, a partnership
                inquiry, or just want to say hello — we'd love to hear from you.
              </p>
              <div className="mt-4 w-12 h-[2px] bg-brand-yellow rounded-full" />
            </div>
          </div>
        </section>

        {/* ═══════ Contact Grid ═══════ */}
        <section className="pb-16 sm:pb-24 lg:pb-32">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

              {/* ── Left: Contact Form ── */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl p-[1.5px] bg-gradient-to-br from-brand-yellow/15 via-brand-border to-brand-yellow/15">
                  <div className="bg-brand-surface rounded-[14.5px] p-5 sm:p-8 lg:p-10 xl:p-12" style={{ boxShadow: 'var(--shadow-md)' }}>
                  {!submitted ? (
                    <>
                      <h2 className="text-[22px] sm:text-[26px] lg:text-[30px] font-extrabold text-brand-dark tracking-[-0.02em] mb-1">
                        Send a message
                      </h2>
                      <p className="text-[14px] sm:text-[15px] text-brand-muted mb-7 sm:mb-8">
                        Fill in your details and we'll respond within 24 hours.
                      </p>

                      <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                          <div>
                            <label htmlFor="contact-name" className="text-[12px] font-semibold text-brand-dark mb-2 block">Name</label>
                            <input
                              id="contact-name"
                              name="name"
                              type="text"
                              required
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="Your full name"
                              className="w-full px-4 py-3 sm:py-3.5 text-[14px] sm:text-[15px] font-medium text-brand-dark bg-white border border-brand-border rounded-[10px] placeholder:text-brand-muted focus:outline-none focus:border-brand-yellow focus:ring-4 focus:ring-brand-yellow/10 transition-all duration-200"
                            />
                          </div>
                          <div>
                            <label htmlFor="contact-email" className="text-[12px] font-semibold text-brand-dark mb-2 block">Email</label>
                            <input
                              id="contact-email"
                              name="email"
                              type="email"
                              required
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="your@email.com"
                              className="w-full px-4 py-3 sm:py-3.5 text-[14px] sm:text-[15px] font-medium text-brand-dark bg-white border border-brand-border rounded-[10px] placeholder:text-brand-muted focus:outline-none focus:border-brand-yellow focus:ring-4 focus:ring-brand-yellow/10 transition-all duration-200"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="contact-subject" className="text-[12px] font-semibold text-brand-dark mb-2 block">What's this about?</label>
                          <select
                            id="contact-subject"
                            name="subject"
                            required
                            value={formData.subject}
                            onChange={handleChange}
                            className="w-full px-4 py-3 sm:py-3.5 text-[14px] sm:text-[15px] font-medium text-brand-dark bg-white border border-brand-border rounded-[10px] focus:outline-none focus:border-brand-yellow focus:ring-4 focus:ring-brand-yellow/10 transition-all duration-200 appearance-none cursor-pointer bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M3%204.5L6%207.5L9%204.5%22%20stroke%3D%22%236B7A99%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px] bg-[right_16px_center] bg-no-repeat"
                          >
                            <option value="">Select a topic</option>
                            <option value="general">General Inquiry</option>
                            <option value="support">Support</option>
                            <option value="partnership">Partnership</option>
                            <option value="feedback">Feedback</option>
                            <option value="media">Press & Media</option>
                          </select>
                        </div>

                        <div>
                          <label htmlFor="contact-message" className="text-[12px] font-semibold text-brand-dark mb-2 block">Message</label>
                          <textarea
                            id="contact-message"
                            name="message"
                            required
                            rows={5}
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="How can we help?"
                            className="w-full px-4 py-3 sm:py-3.5 text-[14px] sm:text-[15px] font-medium text-brand-dark bg-white border border-brand-border rounded-[10px] placeholder:text-brand-muted focus:outline-none focus:border-brand-yellow focus:ring-4 focus:ring-brand-yellow/10 transition-all duration-200 resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="btn-primary w-full sm:w-auto px-10 py-3.5 sm:py-4 text-[15px] group"
                        >
                          Send Message
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-200 group-hover:translate-x-0.5"><path d="M3.5 8h9M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </button>
                      </form>
                    </>
                  ) : (
                    <div className="text-center py-14 sm:py-20">
                      <div className="w-16 h-16 rounded-full bg-brand-dark flex items-center justify-center mx-auto mb-6">
                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                          <path d="M8 14.5l4 4 8-8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <h3 className="text-[24px] sm:text-[28px] font-extrabold text-brand-dark tracking-[-0.02em] mb-2">Message sent.</h3>
                      <p className="text-[15px] sm:text-[16px] text-brand-body leading-relaxed max-w-[360px] mx-auto">
                        Thank you for reaching out. Our team will get back to you within 24 hours.
                      </p>
                      <button
                        onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', subject: '', message: '' }) }}
                        className="mt-6 text-[14px] font-semibold text-brand-yellow hover:underline cursor-pointer"
                      >
                        Send another message
                      </button>
                    </div>
                  )}
                  </div>
                </div>
              </div>

              {/* ── Right: Contact Info ── */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="space-y-10 sm:space-y-12">
                  {/* Email contacts */}
                  <div>
                    <p className="text-[13px] font-semibold text-brand-yellow tracking-wide mb-5">Email Us</p>
                    <div className="space-y-5">
                      {[
                        { label: 'General inquiries', email: 'hello@driveshala.com' },
                        { label: 'Support', email: 'support@driveshala.com' },
                        { label: 'Partnerships', email: 'partners@driveshala.com' },
                      ].map((item) => (
                        <a
                          key={item.email}
                          href={`mailto:${item.email}`}
                          className="block group"
                        >
                          <p className="text-[12px] font-medium text-brand-muted mb-0.5">{item.label}</p>
                          <p className="text-[16px] sm:text-[17px] font-semibold text-brand-dark group-hover:text-brand-yellow transition-colors">{item.email}</p>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-brand-border" />

                  {/* Location */}
                  <div>
                    <p className="text-[13px] font-semibold text-brand-yellow tracking-wide mb-4">Headquarters</p>
                    <p className="text-[16px] sm:text-[17px] font-semibold text-brand-dark leading-[1.5]">
                      Bangalore, Karnataka
                      <br />
                      <span className="font-normal text-brand-body">India</span>
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-brand-border" />

                  {/* Working Hours */}
                  <div>
                    <p className="text-[13px] font-semibold text-brand-yellow tracking-wide mb-4">Working Hours</p>
                    <div className="space-y-2">
                      <div className="flex justify-between max-w-[260px]">
                        <span className="text-[15px] text-brand-body">Mon – Fri</span>
                        <span className="text-[15px] font-medium text-brand-dark">9 AM – 7 PM</span>
                      </div>
                      <div className="flex justify-between max-w-[260px]">
                        <span className="text-[15px] text-brand-body">Saturday</span>
                        <span className="text-[15px] font-medium text-brand-dark">10 AM – 5 PM</span>
                      </div>
                      <div className="flex justify-between max-w-[260px]">
                        <span className="text-[15px] text-brand-body">Sunday</span>
                        <span className="text-[15px] text-brand-muted">Closed</span>
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-brand-border" />

                  {/* Social */}
                  <div>
                    <p className="text-[13px] font-semibold text-brand-yellow tracking-wide mb-4">Follow Us</p>
                    <div className="flex items-center gap-2.5">
                      {[
                        { name: 'Instagram', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg> },
                        { name: 'LinkedIn', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
                        { name: 'Twitter', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
                      ].map((s) => (
                        <a key={s.name} href="#" className="social-icon" aria-label={s.name}>{s.icon}</a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════ Divider ═══════ */}
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-12">
          <div className="h-px bg-brand-border" />
        </div>

        {/* ═══════ Bottom CTA ═══════ */}
        <section className="py-16 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-center">
              <div className="lg:col-span-7">
                <h2 className="text-[24px] sm:text-[30px] lg:text-[36px] font-extrabold tracking-[-0.03em] text-brand-dark leading-[1.12]">
                  Looking to list your driving school on DriveShala?
                </h2>
                <p className="mt-3 text-[16px] sm:text-[17px] text-brand-body max-w-[480px]">
                  Join our growing network of verified driving schools and reach thousands of learners.
                </p>
              </div>
              <div className="lg:col-span-5 flex lg:justify-end">
                <Link
                  to="/become-a-partner"
                  className="btn-primary w-full sm:w-auto px-8 py-3.5 text-[15px] text-center group"
                >
                  Become a Partner
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-200 group-hover:translate-x-0.5"><path d="M3.5 8h9M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </PageContainer>
  )
}
