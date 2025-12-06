import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { WhyBelleFood } from "@/components/why-bellefood"
import { MenuSection } from "@/components/menu-section"
import { SignatureDishes } from "@/components/signature-dishes"
import { MediaSection } from "@/components/media-section"
import { ReviewsSection } from "@/components/reviews-section"
import { AmbassadorSection } from "@/components/ambassador-section"
import { CeoSection } from "@/components/ceo-section"
import { GlovoSection } from "@/components/glovo-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen bg-[oklch(0.97_0.01_80)] overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <WhyBelleFood />
      <MenuSection />
      <SignatureDishes />
      <MediaSection />
      <ReviewsSection />
      <AmbassadorSection />
      <CeoSection />
      <GlovoSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}


