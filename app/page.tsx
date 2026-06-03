import HeroSection from "@/components/hero-section"
import ServicesSection from "@/components/services-section"
import PortfolioSection from "@/components/portfolio-section"
import ContactSection from "@/components/contact-section"

export default function Page() {
  return (
    <main className="relative">
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <ContactSection />
    </main>
  )
}
