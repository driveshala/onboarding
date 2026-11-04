import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0A0D14]">
      <Helmet>
        <title>Page Not Found — DriveShala</title>
      </Helmet>
      
      <Header />
      
      <main className="flex-grow flex items-center justify-center bg-[#0A0D14] text-white py-28 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(255,208,0,0.1),transparent_70%)]" />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/[0.05] border border-white/10 text-[#FFD000] text-2xl font-black mb-6">
            404
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-4">
            Page Not Found
          </h1>
          <p className="text-base sm:text-lg text-white/70 mb-8 max-w-md mx-auto leading-relaxed">
            The page you are looking for does not exist or may have been moved.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/" 
              className="w-full sm:w-auto px-8 py-3.5 bg-[#FFD000] text-[#0A0D14] font-bold rounded-xl hover:bg-[#FFE600] transition-colors shadow-[0_4px_20px_rgba(255,208,0,0.25)] text-center"
            >
              Return Home
            </Link>
            <a 
              href="https://school.driveshala.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-white/10 text-white font-semibold border border-white/20 hover:bg-white/15 rounded-xl transition-colors text-center"
            >
              Register Driving School
            </a>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
