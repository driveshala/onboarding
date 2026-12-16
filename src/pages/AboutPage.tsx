import { Link } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

export default function AboutPage() {
  return (
    <PageContainer>
      <SEOHead
        title="About DriveShala — Reimagining Driving Education in India"
        description="DriveShala is building India's premier driving education platform. Learn about our mission to make quality driving education accessible, transparent, and technology-driven for every learner."
        canonical="https://driveshala.com/about"
      />
      <Header />

      <main className="bg-white">

        {/* ═══════ Hero ═══════ */}
        <section className="pt-20 sm:pt-28 lg:pt-36 pb-12 sm:pb-18 lg:pb-24">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
            <div className="max-w-[800px]">
              <p className="text-[11px] sm:text-[13px] font-semibold text-brand-muted mb-3 sm:mb-4 tracking-[0.14em] uppercase">Our Story</p>
              <h1 className="font-display text-[28px] sm:text-[44px] lg:text-[56px] xl:text-[64px] font-extrabold leading-[1.06] tracking-[-0.04em] text-brand-dark">
                Reimagining how{' '}
                <br className="hidden sm:block" />
                India learns to drive.
              </h1>
            </div>
          </div>
        </section>

        {/* ═══════ Full-width Hero Image ═══════ */}
        <section className="pb-16 sm:pb-24 lg:pb-32">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
            <div className="hidden sm:block rounded-2xl overflow-hidden aspect-[16/5] max-h-[360px]" style={{ boxShadow: 'var(--shadow-lg)' }}>
              <img
                src="/photos/steering-open-road.jpg"
                alt="Dual-control driving training on an open road"
                className="w-full h-full object-cover object-center grayscale contrast-105"
              />
            </div>
          </div>
        </section>

        {/* ═══════ The Problem ═══════ */}
        <section className="pb-16 sm:pb-24 lg:pb-32">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
              <div className="lg:col-span-4">
                <p className="text-[13px] font-semibold text-brand-muted tracking-wide">The Problem</p>
              </div>
              <div className="lg:col-span-8">
                <h2 className="font-display text-[24px] sm:text-[30px] lg:text-[38px] font-extrabold leading-[1.12] tracking-[-0.03em] text-brand-dark mb-6">
                  India's driving education is fragmented.
                </h2>
                <p className="text-[14px] sm:text-[17px] lg:text-[19px] text-brand-body leading-[1.7] max-w-[640px]">
                  Millions of people learn to drive every year — yet the experience remains
                  disorganized, opaque, and inconsistent. Finding a reliable driving school
                  still depends on word-of-mouth. Scheduling is a phone call. Progress is
                  a guess.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════ Divider ═══════ */}
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-12">
          <div className="h-px bg-brand-border" />
        </div>

        {/* ═══════ Our Mission ═══════ */}
        <section className="py-16 sm:py-24 lg:py-32">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
              <div className="lg:col-span-4">
                <p className="text-[13px] font-semibold text-brand-muted tracking-wide">Our Mission</p>
              </div>
              <div className="lg:col-span-8">
                <h2 className="font-display text-[24px] sm:text-[30px] lg:text-[38px] font-extrabold leading-[1.12] tracking-[-0.03em] text-brand-dark mb-6">
                  Bring structure, transparency, and trust to driving education.
                </h2>
                <p className="text-[14px] sm:text-[17px] lg:text-[19px] text-brand-body leading-[1.7] max-w-[640px]">
                  DriveShala is a technology platform that connects learners with
                  verified driving schools. We're building a product where finding
                  the right school, booking a lesson, and tracking your progress
                  is as seamless as booking a ride.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════ Two Photos ═══════ */}
        <section className="pb-16 sm:pb-24 lg:pb-32">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
            <div className="grid grid-cols-2 gap-3 sm:gap-5">
              <div className="rounded-2xl lg:rounded-3xl overflow-hidden aspect-[4/3]">
                <img src="/photos/instructor-evaluation.jpg" alt="Certified instructor guiding learner inside training vehicle" className="w-full h-full object-cover grayscale contrast-105" loading="lazy" />
              </div>
              <div className="rounded-2xl lg:rounded-3xl overflow-hidden aspect-[4/3]">
                <img src="/photos/mirror-highway.jpg" alt="Highway mirror visibility check during driving session" className="w-full h-full object-cover grayscale contrast-105" loading="lazy" />
              </div>
            </div>
          </div>
        </section>

        {/* ═══════ What We Believe ═══════ */}
        <section className="pb-16 sm:pb-24 lg:pb-32 relative">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-12 sm:mb-16">
              <div className="lg:col-span-4">
                <p className="text-[13px] font-semibold text-brand-muted tracking-wide">What We Believe</p>
              </div>
              <div className="lg:col-span-8">
                <h2 className="font-display text-[24px] sm:text-[30px] lg:text-[38px] font-extrabold leading-[1.12] tracking-[-0.03em] text-brand-dark">
                  Quality driving education should be the standard, not the exception.
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-brand-border rounded-2xl overflow-hidden border border-brand-border">
              {[
                {
                  title: 'Safety First',
                  text: 'Every partner school is verified for licensing, vehicle safety, and instructor credentials.',
                },
                {
                  title: 'Full Transparency',
                  text: 'Clear pricing, real availability, honest information — no hidden fees or surprises.',
                },
                {
                  title: 'Design Matters',
                  text: 'We hold our product to the highest standard — every detail is intentional, every interaction refined.',
                },
                {
                  title: 'Access for All',
                  text: 'Quality driving education accessible to every learner, regardless of location or background.',
                },
              ].map((item) => (
                <div key={item.title} className="bg-white p-6 sm:p-8 lg:p-10" style={{ boxShadow: 'var(--shadow-xs)' }}>
                  <h3 className="text-[16px] sm:text-[17px] font-bold text-brand-dark mb-2 tracking-tight">{item.title}</h3>
                  <p className="text-[14px] sm:text-[15px] text-brand-body leading-[1.7]">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════ Divider ═══════ */}
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-12">
          <div className="h-px bg-brand-border" />
        </div>

        {/* ═══════ Building DriveShala ═══════ */}
        <section className="py-16 sm:py-24 lg:py-32">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
              <div className="lg:col-span-5">
                <p className="text-[13px] font-semibold text-brand-muted tracking-wide mb-4 sm:mb-5">Where We Are</p>
                <h2 className="font-display text-[24px] sm:text-[30px] lg:text-[38px] font-extrabold leading-[1.12] tracking-[-0.03em] text-brand-dark mb-5 sm:mb-6">
                  Building across India.
                </h2>
                <p className="text-[15px] sm:text-[17px] text-brand-body leading-[1.7] mb-6">
                  We're building the technology layer that connects learner drivers with
                  verified motor training schools — the mobile apps, the school portal,
                  and the compliance systems that power structured driving education.
                </p>
                <p className="text-[15px] sm:text-[17px] text-brand-body leading-[1.7]">
                  The school portal is live. The learner app is expanding to new cities
                  with a focus on quality and outcomes.
                </p>
              </div>
              <div className="lg:col-span-7">
                <div className="rounded-2xl lg:rounded-3xl overflow-hidden aspect-[16/10]">
                  <img src="/photos/cockpit-two-lane.jpg" alt="View from learner training cockpit on two-lane road" className="w-full h-full object-cover grayscale contrast-105" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════ Team ═══════ */}
        <section className="py-16 sm:py-24 lg:py-32 bg-brand-surface">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-12">
            <div className="max-w-[580px] mb-10 sm:mb-14">
              <p className="text-[13px] font-semibold text-brand-muted tracking-wide mb-4">The Team</p>
              <h2 className="font-display text-[24px] sm:text-[30px] lg:text-[38px] font-extrabold leading-[1.12] tracking-[-0.03em] text-brand-dark mb-5">
                Engineers, designers, and driving education experts.
              </h2>
              <p className="text-[15px] sm:text-[17px] text-brand-body leading-[1.7]">
                We are a cross-functional team united by a shared belief — that
                better-trained drivers mean safer roads. Every decision we make
                is centered around learner outcomes and partner success.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              <div className="rounded-2xl lg:rounded-3xl overflow-hidden aspect-[3/4]">
                <img src="/photos/instructor-evaluation.jpg" alt="DriveShala certified driving instructor" className="w-full h-full object-cover grayscale contrast-105" loading="lazy" />
              </div>
              <div className="rounded-2xl lg:rounded-3xl overflow-hidden aspect-[3/4]">
                <img src="/photos/steering-open-road.jpg" alt="Structured on-road driving instruction" className="w-full h-full object-cover grayscale contrast-105" loading="lazy" />
              </div>
              <div className="rounded-2xl lg:rounded-3xl overflow-hidden aspect-[3/4]">
                <img src="/photos/mirror-highway.jpg" alt="Road awareness and highway lane training" className="w-full h-full object-cover grayscale contrast-105" loading="lazy" />
              </div>
            </div>
          </div>
        </section>

        {/* ═══════ CTA ═══════ */}
        <section className="py-16 sm:py-24 lg:py-32">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-12 text-center">
            <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[44px] font-extrabold tracking-[-0.03em] text-brand-dark leading-[1.1]">
              Interested in what{' '}
              <br className="hidden sm:block" />
              we're building?
            </h2>
            <p className="mt-4 text-[16px] sm:text-[18px] text-brand-body max-w-[420px] mx-auto leading-[1.6]">
              Explore the platform or get in touch with our team.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/"
                className="btn-primary w-full sm:w-auto px-8 py-3.5 text-[15px]"
              >
                Explore DriveShala
              </Link>
              <Link
                to="/contact"
                className="btn-outline w-full sm:w-auto px-8 py-3.5 text-[15px]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </PageContainer>
  )
}
