import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';

const SchoolsPage = lazy(() => import('./pages/SchoolsPage'));
const SchoolDetailPage = lazy(() => import('./pages/SchoolDetailPage'));
const RtoPracticePage = lazy(() => import('./pages/RtoPracticePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PlayStoreComingSoon = lazy(() => import('./pages/PlayStoreComingSoon'));
const AppStoreComingSoon = lazy(() => import('./pages/AppStoreComingSoon'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const BecomePartnerPage = lazy(() => import('./pages/BecomePartnerPage'));
const PartnerInstructorPage = lazy(() => import('./pages/PartnerInstructorPage'));
const PartnerSchoolPage = lazy(() => import('./pages/PartnerSchoolPage'));
const RegisterSchoolPage = lazy(() => import('./pages/RegisterSchoolPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

import MobileBottomNav from './components/layout/MobileBottomNav';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAFAFA]">
      <div className="flex items-center gap-2.5 rounded-xl border border-[#0A0A0A]/15 bg-white px-4 py-2.5 font-mono text-[12px] font-medium text-[#0A0A0A] shadow-xs">
        <svg
          className="h-3.5 w-3.5 animate-spin text-[#0A0A0A]"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="2.5"
          />
          <path
            d="M21 12a9 9 0 0 0-9-9"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
        Loading...
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/schools" element={<SchoolsPage />} />
          <Route path="/schools/:slug" element={<SchoolDetailPage />} />
          <Route path="/rto-practice" element={<RtoPracticePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/download/android" element={<PlayStoreComingSoon />} />
          <Route path="/download/ios" element={<AppStoreComingSoon />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/become-a-partner" element={<BecomePartnerPage />} />
          <Route path="/become-a-partner/instructor" element={<PartnerInstructorPage />} />
          <Route path="/become-a-partner/school" element={<PartnerSchoolPage />} />
          <Route path="/register-school" element={<RegisterSchoolPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
      <MobileBottomNav />
    </>
  );
}
