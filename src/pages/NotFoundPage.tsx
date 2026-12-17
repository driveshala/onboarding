import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFBFD]">
      <Helmet>
        <title>Page Not Found — DriveShala</title>
      </Helmet>
      
      <Header />
      
      <main className="flex-grow flex items-center justify-center bg-[#FAFBFD] text-[#102044] py-24 px-4 relative overflow-hidden">
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#244DED] text-white text-2xl font-black mb-6">
            404
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[#102044] mb-4">
            Page Not Found
          </h1>
          <p className="text-base sm:text-lg text-[#52617A] mb-8 max-w-md mx-auto leading-relaxed">
            The page you are looking for does not exist or may have been moved.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/" 
              className="w-full sm:w-auto px-8 py-3.5 bg-[#244DED] text-white font-semibold rounded-xl hover:bg-[#193AC4] transition-colors text-center"
            >
              Return Home
            </Link>
            <a 
              href="https://school.driveshala.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-[#102044] font-semibold border border-[#DEE4EF] hover:border-[#244DED] hover:text-[#244DED] rounded-xl transition-colors text-center"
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
