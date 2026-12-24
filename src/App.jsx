import ContactSection from './components/ContactSection'
import EditorialCredentials from './components/EditorialCredentials'
import FaqSection from './components/FaqSection'
import FooterCTA from './components/FooterCTA'
import GrandOpeningSection from './components/GrandOpeningSection'
import HeroSection from './components/HeroSection'
import HowCareWorks from './components/HowCareWorks'
import Navbar from './components/Navbar'
import ServicesSection from './components/ServicesSection'
import StatsStrip from './components/StatsStrip'
import WhatsAppFloat from './components/WhatsAppFloat'

function App() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#170D3E]">
      <Navbar onBookClick={scrollToContact} />

      <main>
        <HeroSection onBookClick={scrollToContact} />
        <StatsStrip />
        <ServicesSection onBookClick={scrollToContact} />
        <EditorialCredentials />
        <HowCareWorks onBookClick={scrollToContact} />
        <FaqSection onBookClick={scrollToContact} />
        <GrandOpeningSection onBookClick={scrollToContact} />
        <ContactSection />
      </main>

      <FooterCTA onBookClick={scrollToContact} />

      <WhatsAppFloat />
    </div>
  )
}

export default App
