import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import HeroSection from '../components/sections/HeroSection'
import ServicesSection from '../components/sections/ServicesSection'
import WhatWeOfferSection from '../components/sections/WhatWeOfferSection'
import AboutBrandSection from '../components/sections/AboutBrandSection'
import FAQSection from '../components/sections/FAQSection'

export default function HomePage() {
  return (
    <PageContainer>
      <SEOHead
        title="DriveShala — India's #1 Driving School Booking Platform"
        description="Learn driving from certified schools near you. Book lessons, track progress, and get licensed — all in one app. DriveShala is India's most trusted driving school platform."
        canonical="https://driveshala.com"
      />
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhatWeOfferSection />
        <AboutBrandSection />
        <FAQSection />
      </main>
      <Footer />
    </PageContainer>
  )
}
