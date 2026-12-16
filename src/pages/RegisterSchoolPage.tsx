import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/layout/Header.tsx';
import Footer from '../components/layout/Footer.tsx';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function RegisterSchoolPage() {
  useEffect(() => {
    window.location.replace('https://school.driveshala.com/register');
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA] text-[#0A0A0A]">
      <Helmet>
        <title>Redirecting to DriveShala School Portal...</title>
        <meta httpEquiv="refresh" content="0; url=https://school.driveshala.com/register" />
      </Helmet>

      <Header />

      <main className="flex flex-1 items-center justify-center px-4 py-24">
        <div className="mx-auto max-w-md rounded-xl border border-[#E4E6EB] bg-white p-8 text-center shadow-sm">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#0A0A0A]/15 bg-[#FAFAFA] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A0A0A]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#0A0A0A]" />
            Official Partner Portal
          </div>

          <h1 className="text-[24px] font-extrabold tracking-tight text-[#0A0A0A]">
            Redirecting to School Registration
          </h1>

          <p className="mt-2.5 text-[14px] leading-relaxed text-[#0A0A0A]/65">
            Pin your driving school entrance on the map, upload KYC credentials, and start accepting online bookings on DriveShala.
          </p>

          <a
            href="https://school.driveshala.com/register"
            className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0A0A0A] px-6 text-[14px] font-semibold text-[#FAFAFA] transition hover:bg-[#1C1C1C]"
          >
            <span>Continue to school.driveshala.com</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
