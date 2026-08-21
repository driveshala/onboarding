import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>Page Not Found — DriveShala</title>
      </Helmet>
      
      <Header />
      
      <main className="flex-grow flex items-center justify-center bg-[#002366] text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-8xl md:text-9xl font-bold text-[#F5A623] mb-4">404</h1>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Page Not Found</h2>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-lg mx-auto">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/" 
              className="px-8 py-3 bg-[#F5A623] text-[#002366] font-bold rounded-lg hover:bg-yellow-400 transition-colors shadow-lg"
            >
              Go Home
            </Link>
            <Link 
              to="/contact" 
              className="px-8 py-3 bg-transparent border-2 border-white/20 hover:border-white/50 font-bold rounded-lg transition-colors"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
