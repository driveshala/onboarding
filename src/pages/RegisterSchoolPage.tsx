import { Helmet } from 'react-helmet-async';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import SchoolRegistrationForm from '../components/registration/SchoolRegistrationForm';
import { ShieldCheck, Clock, MapPin, Award } from 'lucide-react';

export default function RegisterSchoolPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Helmet>
        <title>Register Your Driving School — DriveShala</title>
        <meta name="description" content="Register your driving school on DriveShala and reach thousands of students. Quick 48-hour verification. Join India's largest driving school network." />
      </Helmet>

      <Header />

      <main className="flex-grow pb-24">
        {/* ── Premium Hero Section ── */}
        <div className="relative bg-brand-dark text-white pt-28 sm:pt-32 pb-28 sm:pb-32 overflow-hidden">
          {/* Background elements */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-2/5 h-full bg-gradient-to-l from-brand-yellow/8 to-transparent" />
            <div className="absolute bottom-0 left-0 w-1/3 h-3/4 bg-gradient-to-tr from-brand-blue/30 to-transparent rounded-tr-[120px]" />
            <div className="absolute top-20 left-10 w-72 h-72 bg-brand-yellow/5 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-20 w-56 h-56 bg-brand-blue/10 rounded-full blur-3xl" />
          </div>
          {/* Grid pattern */}
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(rgba(245,166,35,0.06) 1px, transparent 1px)',
            backgroundSize: '32px 32px'
          }} />

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-yellow/15 rounded-full text-brand-yellow text-xs font-bold uppercase tracking-wider mb-5">
              <Award size={14} /> Join India's Largest Network
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-5 leading-tight">
              Register Your <br className="hidden sm:block" />
              <span className="text-brand-yellow">Driving School</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8">
              Grow your business with DriveShala's digital platform. Reach thousands of students, manage bookings, and build your brand online.
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {[
                { icon: ShieldCheck, text: 'Verified Listing', desc: 'Build trust' },
                { icon: Clock, text: '48hr Verification', desc: 'Quick process' },
                { icon: MapPin, text: 'Pan India', desc: 'All states' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 px-4 py-2.5 bg-white/5 backdrop-blur rounded-xl border border-white/10">
                  <div className="w-9 h-9 bg-brand-yellow/15 rounded-lg flex items-center justify-center">
                    <item.icon size={16} className="text-brand-yellow" />
                  </div>
                  <div className="text-left">
                    <p className="text-white text-sm font-bold leading-tight">{item.text}</p>
                    <p className="text-gray-400 text-[11px]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Form Section (overlaps hero) ── */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-14 relative z-20">
          <SchoolRegistrationForm />
        </div>
      </main>

      <Footer />
    </div>
  );
}
