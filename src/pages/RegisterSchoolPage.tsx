import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { Award, ArrowRight } from 'lucide-react';

export default function RegisterSchoolPage() {
  useEffect(() => {
    // Automatically redirect to the live DriveShala School Portal
    window.location.replace('https://school.driveshala.com');
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0D14] flex flex-col text-white">
      <Helmet>
        <title>Redirecting to DriveShala School Portal...</title>
        <meta httpEquiv="refresh" content="0; url=https://school.driveshala.com" />
      </Helmet>

      <Header />

      <main className="flex-grow flex items-center justify-center py-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(255,208,0,0.12),transparent_70%)]" />

        <div className="max-w-lg mx-auto text-center relative z-10 p-8 rounded-3xl bg-white/[0.04] border border-[#FFD000]/30 backdrop-blur-md shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#FFD000]/20 border border-[#FFD000]/40 rounded-full text-[#FFD000] text-xs font-bold uppercase tracking-wider mb-6">
            <Award size={14} className="text-[#FFD000]" />
            Official School Portal
          </div>

          <h1 className="text-3xl font-black text-white mb-3">
            Redirecting to <span className="text-[#FFD000]">School Portal</span>
          </h1>

          <p className="text-slate-300 text-sm leading-relaxed mb-8">
            You are being forwarded to the official DriveShala Driving School Onboarding Portal.
          </p>

          <a
            href="https://school.driveshala.com"
            className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#FFD000] text-[#0A0D14] font-bold rounded-xl hover:bg-[#FFE600] transition-colors shadow-[0_4px_24px_rgba(255,208,0,0.3)] text-base"
          >
            Continue to school.driveshala.com
            <ArrowRight size={18} />
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
