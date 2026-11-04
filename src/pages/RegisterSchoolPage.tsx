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
        <div className="relative bg-[#0A0D14] text-white pt-28 sm:pt-36 pb-28 sm:pb-36 overflow-hidden border-b border-white/10">
          {/* Subtle architectural background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(255,208,0,0.1),transparent_75%)]" />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(rgba(255,208,0,0.2) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#FFD000]/15 border border-[#FFD000]/40 rounded-full text-[#FFD000] text-xs font-bold uppercase tracking-wider mb-5">
              <Award size={14} className="text-[#FFD000]" />
              Official Motor Training School Onboarding
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-5 leading-tight font-display">
              Register Your <br className="hidden sm:block" />
              <span className="text-[#FFD000]">Driving School</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
              Join India's verified driving school network. Receive direct student admissions, automate WhatsApp document renewal reminders, and streamline candidate RTO scheduling.
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-5">
              {[
                { icon: ShieldCheck, text: 'RTO Certified Listing', desc: 'Motor Vehicles Act compliant' },
                { icon: Clock, text: '48hr Fast Verification', desc: 'Quick RTO document audit' },
                { icon: MapPin, text: 'Pan-India Coverage', desc: 'All state transport offices' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-2.5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 shadow-sm">
                  <div className="w-9 h-9 bg-[#FFD000]/15 border border-[#FFD000]/30 rounded-lg flex items-center justify-center">
                    <item.icon size={17} className="text-[#FFD000]" />
                  </div>
                  <div className="text-left">
                    <p className="text-white text-sm font-bold leading-tight">{item.text}</p>
                    <p className="text-slate-400 text-[11px] mt-0.5">{item.desc}</p>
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
