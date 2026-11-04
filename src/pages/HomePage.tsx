import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import HeroSection from '../components/sections/HeroSection'
import ServicesSection from '../components/sections/ServicesSection'
import WhatWeOfferSection from '../components/sections/WhatWeOfferSection'
import AboutBrandSection from '../components/sections/AboutBrandSection'
import FAQSection from '../components/sections/FAQSection'
import FinalCTASection from '../components/sections/FinalCTASection'

export default function HomePage() {
  return (
    <PageContainer>
      <SEOHead
        title="DriveShala — India's Premier Driving School & Compliance Network"
        description="Learn driving with verified motor training schools. Driving schools: register online for cloud portal access and automated WhatsApp document renewal reminders with a 30-day free trial."
        canonical="https://driveshala.com"
      />
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhatWeOfferSection />
        <AboutBrandSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
    </PageContainer>
  )
}
