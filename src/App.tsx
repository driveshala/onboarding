import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import PlayStoreComingSoon from './pages/PlayStoreComingSoon'
import AppStoreComingSoon from './pages/AppStoreComingSoon'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import BecomePartnerPage from './pages/BecomePartnerPage'
import PartnerInstructorPage from './pages/PartnerInstructorPage'
import PartnerSchoolPage from './pages/PartnerSchoolPage'
import RegisterSchoolPage from './pages/RegisterSchoolPage'
import NotFoundPage from './pages/NotFoundPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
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
    </>
  )
}
